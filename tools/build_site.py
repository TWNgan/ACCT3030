"""Build site/data.js from notes/<topic>/{notes.md, flashcards.json, mcq.json, short.json}
and notes/_site/{method,strategy}.md.

Usage: python tools/build_site.py
"""
import html as htmllib
import json
import re
import sys
import time
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parents[1]
# optional overrides for testing: python tools/build_site.py <notes_dir> <site_dir>
NOTES = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ROOT / "notes"
SITE = Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else ROOT / "site"

TOPICS = [
    {"id": "cash", "short": "1. Cash & Receivables", "color": "#2563eb",
     "blurb": "Cash composition、bank reconciliation、allowance/ECL、notes receivable (par/discount/premium)、derecognition & factoring"},
    {"id": "inv", "short": "2. Inventories Valuation", "color": "#059669",
     "blurb": "LCNRV、COGS vs Loss method & reversal、purchase commitments、gross profit method、retail inventory method (conventional vs cost)"},
    {"id": "ppe", "short": "3. PPE & Impairments", "color": "#dc2626",
     "blurb": "IAS 16 initial cost、IAS 23 borrowing costs (specific vs general)、exchanges、depreciation & components、IAS 36 impairment & reversal、revaluation"},
    {"id": "intangibles", "short": "4. Intangible Assets", "color": "#7c3aed",
     "blurb": "IAS 38 definition、Research vs Development (6 criteria)、amortization vs indefinite life、Goodwill & Bargain Purchase、BrightLife case"},
    {"id": "liab", "short": "5. Liabilities", "color": "#d97706",
     "blurb": "Current liabilities & refinancing、IAS 37 provisions vs contingencies、warranties、environmental/decommissioning PV、onerous contracts & restructuring"},
    {"id": "equity", "short": "6. Equities", "color": "#db2777",
     "blurb": "Share issuance、treasury shares (cost method)、preference share features、dividends (cash/property/share) & splits、ROE / Payout / BVPS cases"},
    {"id": "ratios", "short": "7. Financial Ratios", "color": "#0891b2",
     "blurb": "Wk 3–4 PPT #33–36 全部 17 條比率 + Topics 1–6 專屬比率、Transaction Impact Matrix、DuPont & 案例批判分析"},
]

CALLOUTS = {
    "KEY": ("key", "必背 KEY"),
    "TRAP": ("trap", "陷阱 TRAP"),
    "EXAM": ("exam", "考試技巧 EXAM"),
    "EG": ("eg", "例子 EXAMPLE"),
}

LIST_RE = re.compile(r"^(\s*)([-*+]|\d+[.)])\s+")
problems = []


# ---------------------------------------------------------------- markdown prep
def normalize_md(text):
    """Make GitHub-flavoured habits work with Python-Markdown: blank line before lists/tables
    (also inside blockquotes), 2-space nested lists -> 4-space, never touching code fences."""
    lines = text.replace("\r\n", "\n").split("\n")
    two_space = any(
        (m := LIST_RE.match(l)) and len(m.group(1)) % 4 == 2 for l in lines if not l.lstrip().startswith(">")
    )
    out = []
    in_fence = False
    prev_content = ""
    prev_prefix = None
    for line in lines:
        prefix_m = re.match(r"^(\s{0,3}>\s?)", line)
        prefix = prefix_m.group(1) if prefix_m else ""
        content = line[len(prefix):]
        if content.strip().startswith("```"):
            in_fence = not in_fence
            out.append(line)
            prev_content, prev_prefix = content, prefix
            continue
        if not in_fence:
            m = LIST_RE.match(content)
            if m and two_space and not prefix:
                indent = len(m.group(1))
                content = " " * (indent * 2) + content[indent:]
            is_list = bool(m)
            is_table = content.lstrip().startswith("|")
            prev_is_list = bool(LIST_RE.match(prev_content))
            prev_is_table = prev_content.lstrip().startswith("|")
            same_block = prev_prefix == prefix
            if same_block and prev_content.strip():
                if is_list and not prev_is_list and not prev_content.startswith(" "):
                    out.append(prefix.rstrip() if prefix else "")
                elif is_table and not prev_is_table:
                    out.append(prefix.rstrip() if prefix else "")
        out.append(prefix + content)
        prev_content, prev_prefix = content, prefix
    return "\n".join(out)


def sanitize(html):
    html = re.sub(r"<(script|style|iframe)\b.*?</\1>", "", html, flags=re.S | re.I)
    html = re.sub(r"\son\w+\s*=\s*(\"[^\"]*\"|'[^']*'|[^\s>]+)", "", html, flags=re.I)
    return html


def md_block(text):
    return sanitize(markdown.markdown(normalize_md(text), extensions=["tables", "fenced_code", "sane_lists"]))


def md_inline(text):
    """For card / MCQ fields: newlines kept as <br>, single paragraph unwrapped."""
    html = sanitize(markdown.markdown(normalize_md(str(text)), extensions=["tables", "fenced_code", "sane_lists", "nl2br"]))
    m = re.fullmatch(r"\s*<p>(.*?)</p>\s*", html, flags=re.S)
    if m and "<p>" not in m.group(1):
        return m.group(1)
    return html


def fix_option_refs(text):
    """Explanations sometimes cite options by their 0-based JSON index ("選項 0、2"); the site shows A–D."""
    def repl(m):
        return m.group(1) + re.sub(r"[0-3]", lambda d: "ABCD"[int(d.group())], m.group(2))
    return re.sub(r"(選項\s*|\b[Oo]ptions?\s+)((?:[0-3](?![\d.,%])(?:\s*(?:、|,|，|和|及|與|或|and|or|/)\s*)?)+)", repl, text)


def stars(html):
    return re.sub(r"(★+)", r'<span class="stars">\1</span>', html)


def callouts(html):
    def repl(m):
        body = m.group(1)
        head = re.match(r"\s*<p>\[!(\w+)\][ \t]*([^\n<]*)(\n|</p>)", body)
        if not head or head.group(1).upper() not in CALLOUTS:
            return m.group(0)
        cls, label = CALLOUTS[head.group(1).upper()]
        title = head.group(2).strip()
        rest = body[head.end():]
        if head.group(3) == "\n":
            rest = "<p>" + rest  # the first paragraph continues after the title line
        rest = re.sub(r"<p>\s*</p>", "", rest)
        title_html = f'<div class="callout-title">{label}{" · " + title if title else ""}</div>'
        return f'<div class="callout {cls}">{title_html}{rest}</div>'

    return re.sub(r"<blockquote>(.*?)</blockquote>", repl, html, flags=re.S)


def selftest(html):
    html = re.sub(
        r"<p>Q[:：]\s*(.*?)\s*(?:<br\s*/?>)?\n\s*A[:：]\s*(.*?)</p>",
        r'<details class="selftest"><summary>Q: \1</summary><div>A: \2</div></details>',
        html, flags=re.S)
    html = re.sub(
        r"<p>Q[:：]\s*(.*?)</p>\s*<p>A[:：]\s*(.*?)</p>",
        r'<details class="selftest"><summary>Q: \1</summary><div>A: \2</div></details>',
        html, flags=re.S)
    return html


def text_of(html):
    return htmllib.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", html)).strip())


def wrap_sections(html, tid):
    """Give every h2/h3 an id and wrap heading + following content into <section class="sec">."""
    toc, sections = [], []
    parts = re.split(r"(?=<h[23][ >])", html)
    out = [parts[0]]
    n = 0
    for part in parts[1:]:
        m = re.match(r"<h([23])[^>]*>(.*?)</h\1>", part, flags=re.S)
        if not m:
            out.append(part)
            continue
        n += 1
        level, inner = m.group(1), m.group(2)
        sid = f"{tid}-s{n}"
        body = part[m.end():]
        title = text_of(inner)
        entry = {"id": sid, "title": title, "level": int(level)}
        if re.search(r"考點地圖|一分鐘總結|自我測試|Exam map|recap|self-test", title, flags=re.I):
            entry["meta"] = True  # navigation/recap sections: no confidence tracking
        toc.append(entry)
        sections.append({"id": sid, "title": title, "level": int(level), "text": text_of(body)[:4000]})
        out.append(
            f'<section class="sec" data-id="{sid}" data-level="{level}">'
            f'<h{level} id="{sid}">{inner}</h{level}><div class="sec-body">{body}</div></section>')
    return "".join(out), toc, sections


# ---------------------------------------------------------------- answer splitting (step reveal)
VOID = {"br", "hr", "img", "input", "col", "area", "wbr", "source", "meta", "link"}


class TopBlocks(HTMLParser):
    def __init__(self, text):
        super().__init__(convert_charrefs=False)
        self.text = text
        self.offsets = [0]
        for line in text.splitlines(keepends=True):
            self.offsets.append(self.offsets[-1] + len(line))
        self.depth = 0
        self.start = None
        self.tag = None
        self.blocks = []

    def pos(self):
        line, col = self.getpos()
        return self.offsets[line - 1] + col

    def handle_starttag(self, tag, attrs):
        if tag in VOID:
            if self.depth == 0:
                s = self.pos()
                self.blocks.append((tag, s, s + len(self.get_starttag_text())))
            return
        if self.depth == 0:
            self.start, self.tag = self.pos(), tag
        self.depth += 1

    def handle_startendtag(self, tag, attrs):
        if self.depth == 0:
            s = self.pos()
            self.blocks.append((tag, s, s + len(self.get_starttag_text())))

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        self.depth -= 1
        if self.depth == 0 and self.start is not None:
            end = self.text.index(">", self.pos()) + 1
            self.blocks.append((self.tag, self.start, end))
            self.start = None


def top_blocks(html):
    p = TopBlocks(html)
    p.feed(html)
    p.close()
    return [(tag, html[s:e]) for tag, s, e in p.blocks]


def answer_blocks(html):
    blocks = []
    for tag, frag in top_blocks(html):
        if tag in ("ol", "ul"):
            inner = re.sub(rf"^<{tag}[^>]*>|</{tag}>$", "", frag.strip())
            items = [f for t, f in top_blocks(inner) if t == "li"]
            if len(items) > 1:
                for i, li in enumerate(items, 1):
                    blocks.append(f'<ol start="{i}">{li}</ol>' if tag == "ol" else f"<ul>{li}</ul>")
                continue
        blocks.append(frag)
    return blocks or [html]


# ---------------------------------------------------------------- loading
def load_json(path, topic):
    if not path.exists():
        problems.append(f"{topic}: missing {path.name}")
        return []
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        problems.append(f"{topic}: {path.name} is not valid JSON ({e})")
        return []
    if not isinstance(data, list):
        problems.append(f"{topic}: {path.name} is not a JSON array")
        return []
    return data


def build_topic(cfg):
    tid = cfg["id"]
    folder = NOTES / tid
    md_path = folder / "notes.md"
    if not md_path.exists():
        problems.append(f"{tid}: missing notes.md (topic skipped)")
        return None, [], [], []
    md = md_path.read_text(encoding="utf-8")
    title_m = re.search(r"^#\s+(.+)$", md, flags=re.M)
    title = title_m.group(1).strip() if title_m else cfg["short"]
    md = re.sub(r"^#\s+.+$", "", md, count=1, flags=re.M)
    html = selftest(callouts(stars(md_block(md))))
    html, toc, sections = wrap_sections(html, tid)
    topic = dict(cfg, title=title, html=html, toc=toc, sections=sections)

    cards = []
    for i, c in enumerate(load_json(folder / "flashcards.json", tid)):
        if not c.get("front") or not c.get("back"):
            problems.append(f"{tid}: card #{i} missing front/back")
            continue
        cards.append({"id": f"{tid}:{c.get('id') or i}", "topic": tid, "front": stars(md_inline(c["front"])),
                      "back": stars(md_inline(c["back"])), "tags": c.get("tags", []), "star": int(c.get("star", 0) or 0)})

    mcqs = []
    for i, q in enumerate(load_json(folder / "mcq.json", tid)):
        opts = q.get("options", [])
        ans = q.get("answer")
        if len(opts) != 4 or not isinstance(ans, int) or not 0 <= ans < 4 or not q.get("stem"):
            problems.append(f"{tid}: mcq {q.get('id', i)} malformed (options={len(opts)}, answer={ans!r})")
            continue
        mcqs.append({"id": f"{tid}:{q.get('id') or i}", "topic": tid, "stem": md_inline(q["stem"]),
                     "options": [md_inline(o) for o in opts], "answer": ans,
                     "explanation": md_inline(fix_option_refs(q.get("explanation", ""))),
                     "difficulty": int(q.get("difficulty", 2) or 2),
                     "source": q.get("source", ""), "tags": q.get("tags", [])})

    shorts = []
    for i, s in enumerate(load_json(folder / "short.json", tid)):
        if not s.get("question") or not s.get("answer"):
            problems.append(f"{tid}: short {s.get('id', i)} missing question/answer")
            continue
        ans_html = md_block(s["answer"])
        shorts.append({"id": f"{tid}:{s.get('id') or i}", "topic": tid, "marks": int(s.get("marks", 10) or 10),
                       "question": md_block(s["question"]), "answer": ans_html, "blocks": answer_blocks(ans_html),
                       "marking": [md_inline(m) for m in s.get("marking", [])], "source": s.get("source", "")})
    return topic, cards, mcqs, shorts


def main():
    topics, cards, mcqs, shorts = [], [], [], []
    for cfg in TOPICS:
        t, c, q, s = build_topic(cfg)
        if t:
            topics.append(t)
            cards += c
            mcqs += q
            shorts += s
            dist = Counter(x["answer"] for x in q)
            print(f"{cfg['id']:8} sections={len(t['toc']):3}  cards={len(c):3}  mcq={len(q):3}  short={len(s):2}  "
                  f"answers A/B/C/D={dist[0]}/{dist[1]}/{dist[2]}/{dist[3]}  html={len(t['html']) // 1024}KB")
    for kind, items in (("card", cards), ("mcq", mcqs), ("short", shorts)):
        dupes = [k for k, v in Counter(x["id"] for x in items).items() if v > 1]
        if dupes:
            problems.append(f"duplicate {kind} ids: {dupes[:5]}")
    pages = {}
    for name in ("method", "strategy", "sprint60"):
        p = NOTES / "_site" / f"{name}.md"
        pages[name] = selftest(callouts(stars(md_block(p.read_text(encoding="utf-8"))))) if p.exists() else ""
    data = {
        "meta": {"exam": "2026-12-08T09:00:00+08:00", "examEnd": "2026-12-08T11:00:00+08:00"},
        "topics": topics, "cards": cards, "mcq": mcqs, "short": shorts, "pages": pages,
    }
    js = "window.DATA = " + json.dumps(data, ensure_ascii=False).replace("</", "<\\/") + ";\n"
    (SITE / "data.js").write_text(js, encoding="utf-8")
    # cache-busting: browsers otherwise keep serving an old data.js / app.js after a rebuild
    index = SITE / "index.html"
    version = str(int(time.time()))
    html = re.sub(r'(href|src)="(style\.css|data\.js|app\.js)(\?v=\d+)?"', rf'\1="\2?v={version}"', index.read_text(encoding="utf-8"))
    index.write_text(html, encoding="utf-8")
    print(f"wrote site/data.js ({len(js) // 1024} KB): {len(topics)} topics, {len(cards)} cards, {len(mcqs)} MCQs, {len(shorts)} short questions")
    if problems:
        print("\nPROBLEMS:")
        for p in problems:
            print(" -", p)
    return 0


if __name__ == "__main__":
    sys.exit(main())
