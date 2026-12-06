"""Build the 2-sided A4 cheat sheet: cheatsheet/cheatsheet.md -> cheatsheet.html -> PDF (Edge headless)
-> PNG previews. Copies HTML + PDF into site/.

Usage: python tools/build_cheatsheet.py [font_pt]
Markdown conventions:
  # Topic title {topic-id}      -> coloured topic bar (topic ids as in build_site.TOPICS)
  ## [3B] Sub-topic             -> searchable section heading with an index code
  ---page---                    -> force side 2 to start here
"""
import re
import shutil
import subprocess
import sys
from pathlib import Path

import markdown

sys.path.insert(0, str(Path(__file__).resolve().parent))
from build_site import TOPICS, normalize_md  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "cheatsheet" / "final_cheatsheet.md"
OUT_HTML = ROOT / "cheatsheet" / "final_cheatsheet.html"
OUT_PDF = ROOT / "cheatsheet" / "ACCT3030_Final_CheatSheet.pdf"
EDGE = Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe")
COLORS = {t["id"]: t["color"] for t in TOPICS}
COLORS["gen"] = "#475467"

CSS = """
@page { size: A4; margin: 3.2mm 3.2mm 3mm 3.2mm; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body {
  font-family: "Arial Narrow", "Segoe UI", "Microsoft JhengHei", sans-serif;
  font-size: __FONT__pt; line-height: 1.13; color: #111;
  -webkit-print-color-adjust: exact; print-color-adjust: exact;
}
.sheet { column-count: 4; column-gap: 1.8mm; column-rule: 0.3pt solid #bbb; column-fill: auto; }
.pagebreak { break-before: page; height: 0; }
.topic {
  break-after: avoid; column-span: none; margin: 1.2pt 0 0.8pt; padding: 0.6pt 2pt;
  color: #fff; font-weight: 700; font-size: 1.12em; border-radius: 1.5pt;
}
h2 { font-size: 1.0em; margin: 1.6pt 0 0.4pt; padding: 0 1pt; break-after: avoid; border-bottom: 0.6pt solid currentColor; }
h2 .code { display: inline-block; font-size: .92em; padding: 0 1.5pt; margin-right: 1.5pt; color: #fff; border-radius: 1pt; }
h3 { font-size: 1em; margin: 1pt 0 0; break-after: avoid; }
p { margin: 0.4pt 0; }
ul, ol { margin: 0.2pt 0 0.6pt; padding-left: 7pt; }
li { margin: 0; }
li > ul, li > ol { margin: 0; padding-left: 6pt; }
table { border-collapse: collapse; width: 100%; margin: 0.6pt 0 1pt; break-inside: avoid; font-size: .96em; }
th, td { border: 0.3pt solid #999; padding: 0.2pt 1.2pt; vertical-align: top; text-align: left; overflow-wrap: break-word; }
th { background: #eef0f4; }
code { font-family: "Arial Narrow", "Microsoft JhengHei", sans-serif; font-weight: 700; background: #f2f3f6; padding: 0 1pt; border-radius: 1pt; }
pre { margin: 0.6pt 0 1pt; padding: 1pt 2pt; background: #f2f3f6; border-radius: 1.5pt; break-inside: avoid; white-space: pre-wrap; }
pre code { padding: 0; background: none; font-family: "Arial Narrow", "Microsoft JhengHei", sans-serif; font-size: .97em; line-height: 1.12; }
strong { font-weight: 700; }
.idx { font-size: .95em; margin: 0 0 1pt; padding: 1pt 2pt; border: 0.5pt solid #999; border-radius: 1.5pt; break-inside: avoid; }
.idx b { font-size: 1.1em; }
.warn { color: #b42318; }
"""


def render(font_pt):
    md = SRC.read_text(encoding="utf-8")
    chunks = []
    current = "gen"
    for block in re.split(r"(?m)^(?=# |---page---)", md):
        if block.startswith("---page---"):
            chunks.append('<div class="pagebreak"></div>')
            block = block[len("---page---"):]
        m = re.match(r"# (.+?)\s*\{([\w-]+)\}\s*\n", block)
        if m:
            current = m.group(2)
            color = COLORS.get(current, "#475467")
            chunks.append(f'<div class="topic" style="background:{color}">{m.group(1)}</div>')
            block = block[m.end():]
        html = markdown.markdown(normalize_md(block), extensions=["tables", "fenced_code", "sane_lists"])
        color = COLORS.get(current, "#475467")
        html = re.sub(r"<h2>\[([^\]]+)\]\s*", rf'<h2 style="color:{color}"><span class="code" style="background:{color}">\1</span>', html)
        html = re.sub(r"<h2>(?!<span)", f'<h2 style="color:{color}">', html)
        html = html.replace("⚠", '<span class="warn">⚠</span>')
        chunks.append(html)
    body = "\n".join(chunks)
    doc = (f'<!doctype html><html lang="zh-Hant-HK"><head><meta charset="utf-8"><title>ACCT3030 Final Exam Cheat Sheet</title>'
           f'<style>{CSS.replace("__FONT__", str(font_pt))}</style></head><body><div class="sheet">{body}</div></body></html>')
    OUT_HTML.write_text(doc, encoding="utf-8")


def to_pdf():
    profile = ROOT / "work" / "edge-profile"
    cmd = [str(EDGE), "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--no-first-run",
           f"--user-data-dir={profile}", f"--print-to-pdf={OUT_PDF}", OUT_HTML.as_uri()]
    subprocess.run(cmd, check=True, timeout=120, capture_output=True)


def previews():
    import fitz

    doc = fitz.open(OUT_PDF)
    pages = doc.page_count
    for i, page in enumerate(doc, 1):
        page.get_pixmap(dpi=110).save(str(ROOT / "work" / f"cheatsheet_p{i}.png"))
    # how full is the last page? (lowest text line / page height)
    last = doc[-1]
    blocks = last.get_text("blocks")
    bottom = max((b[3] for b in blocks), default=0)
    cols = sorted({round(b[0] / (last.rect.width / 4)) for b in blocks})
    return pages, bottom / last.rect.height, cols


def main():
    font_pt = float(sys.argv[1]) if len(sys.argv) > 1 else 7.2
    render(font_pt)
    to_pdf()
    pages, fill, cols = previews()
    site = ROOT / "site"
    shutil.copyfile(OUT_HTML, site / "cheatsheet.html")
    shutil.copyfile(OUT_PDF, site / "cheatsheet.pdf")
    print(f"font={font_pt}pt pages={pages} last-page lowest text at {fill:.0%} of height; columns used on last page={cols}")


if __name__ == "__main__":
    main()
