"""Dump readable text from course files: pptx (slide text + speaker notes),
docx (paragraphs + tables in order), xlsx (values + formulas + comments),
and pdf (page count + outline).

Usage: python -I extract.py <materials_dir> <out_dir> [subfolder ...]
Each input file becomes <out_dir>/<same relative path>.txt
"""
import site
import sys
from pathlib import Path

# Run with `python -I` (keeps cwd/script dir out of sys.path); re-add only the user
# site-packages, where python-pptx / python-docx / openpyxl / PyMuPDF are installed.
sys.path.append(site.getusersitepackages())


def pptx_dump(path):
    from pptx import Presentation
    from pptx.enum.shapes import MSO_SHAPE_TYPE

    prs = Presentation(path)
    out = [f"[{len(prs.slides)} slides]"]

    def walk(shapes):
        for sh in shapes:
            if sh.shape_type == MSO_SHAPE_TYPE.GROUP:
                walk(sh.shapes)
                continue
            if sh.has_text_frame:
                for p in sh.text_frame.paragraphs:
                    text = "".join(r.text for r in p.runs) or p.text
                    if text.strip():
                        out.append("  " * p.level + "- " + text.strip())
            if getattr(sh, "has_table", False) and sh.has_table:
                out.append("[table]")
                for row in sh.table.rows:
                    out.append(" | ".join(c.text.replace("\n", " ").strip() for c in row.cells))
            if sh.shape_type == MSO_SHAPE_TYPE.PICTURE:
                out.append("[picture]")
            if getattr(sh, "has_chart", False) and sh.has_chart:
                out.append("[chart]")

    for i, slide in enumerate(prs.slides, 1):
        out.append(f"\n===== Slide {i} =====")
        walk(slide.shapes)
        if slide.has_notes_slide and slide.notes_slide.notes_text_frame is not None:
            notes = slide.notes_slide.notes_text_frame.text.strip()
            if notes:
                out.append("--- speaker notes ---")
                out.append(notes)
    return "\n".join(out)


def docx_dump(path):
    import docx
    from docx.table import Table
    from docx.text.paragraph import Paragraph

    d = docx.Document(path)
    out = []
    for child in d.element.body.iterchildren():
        tag = child.tag.rsplit("}", 1)[-1]
        if tag == "p":
            p = Paragraph(child, d)
            if p.text.strip():
                style = p.style.name if p.style is not None else ""
                prefix = f"[{style}] " if style.startswith(("Heading", "Title")) else ""
                out.append(prefix + p.text)
            if child.xpath(".//m:oMath"):
                out.append("[equation here - see PDF]")
        elif tag == "tbl":
            out.append("[table]")
            for row in Table(child, d).rows:
                out.append(" | ".join(c.text.replace("\n", " ").strip() for c in row.cells))
            out.append("[/table]")
    images = sum(1 for r in d.part.rels.values() if "image" in r.reltype)
    out.append(f"\n[images in document: {images}]")
    return "\n".join(out)


def xlsx_dump(path):
    import openpyxl

    wb_f = openpyxl.load_workbook(path, data_only=False)
    wb_v = openpyxl.load_workbook(path, data_only=True)
    out = []
    for ws in wb_f.worksheets:
        wv = wb_v[ws.title]
        out.append(f"\n===== Sheet: {ws.title} ({ws.dimensions}) =====")
        for row in ws.iter_rows():
            cells = []
            for c in row:
                if c.value is None:
                    continue
                if isinstance(c.value, str) and c.value.startswith("="):
                    v = wv[c.coordinate].value
                    if isinstance(v, float):
                        v = round(v, 4)
                    cells.append(f"{c.coordinate}: {v!r} [{c.value}]")
                else:
                    v = c.value
                    if isinstance(v, float):
                        v = round(v, 4)
                    cells.append(f"{c.coordinate}: {v!r}")
                if c.comment is not None:
                    cells.append(f"(comment {c.coordinate}: {c.comment.text.strip()})")
            if cells:
                out.append("   ".join(cells))
    return "\n".join(out)


def pdf_dump(path):
    import fitz

    doc = fitz.open(path)
    out = [f"[{doc.page_count} pages]"]
    toc = doc.get_toc()
    if toc:
        out.append("Outline:")
        out.extend(f"{'  ' * (lvl - 1)}{title} -> p{page}" for lvl, title, page in toc)
    else:
        out.append("(no outline)")
    return "\n".join(out)


HANDLERS = {".pptx": pptx_dump, ".docx": docx_dump, ".xlsx": xlsx_dump, ".pdf": pdf_dump}


def main():
    src = Path(sys.argv[1]).resolve()
    dst = Path(sys.argv[2]).resolve()
    subfolders = sys.argv[3:]
    roots = [src / s for s in subfolders] if subfolders else [src]
    for root in roots:
        for f in sorted(root.rglob("*")):
            handler = HANDLERS.get(f.suffix.lower())
            if not f.is_file() or handler is None:
                continue
            rel = f.relative_to(src)
            target = dst / (str(rel) + ".txt")
            target.parent.mkdir(parents=True, exist_ok=True)
            try:
                target.write_text(handler(f), encoding="utf-8")
                print(f"OK   {rel}  ({target.stat().st_size} bytes)")
            except Exception as e:  # keep going on one bad file
                print(f"FAIL {rel}: {type(e).__name__}: {e}")


if __name__ == "__main__":
    main()
