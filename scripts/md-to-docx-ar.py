"""Convertit un fichier Markdown arabe en .docx avec support RTL."""
from __future__ import annotations

import re
import sys
from pathlib import Path

from docx import Document
from docx.enum.table import WD_ALIGN_VERTICAL
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from docx.shared import Cm, Pt, RGBColor


ARABIC_FONT = "Traditional Arabic"
LATIN_FONT = "Calibri"


def _set_rtl(paragraph) -> None:
    """Force la direction RTL sur un paragraphe."""
    pPr = paragraph._p.get_or_add_pPr()
    bidi = OxmlElement("w:bidi")
    bidi.set(qn("w:val"), "1")
    pPr.append(bidi)
    paragraph.alignment = WD_ALIGN_PARAGRAPH.RIGHT


def _set_run_font(run, size_pt: int = 12, bold: bool = False) -> None:
    run.font.name = ARABIC_FONT
    run.font.size = Pt(size_pt)
    run.bold = bold
    rPr = run._element.get_or_add_rPr()
    rFonts = rPr.find(qn("w:rFonts"))
    if rFonts is None:
        rFonts = OxmlElement("w:rFonts")
        rPr.insert(0, rFonts)
    rFonts.set(qn("w:cs"), ARABIC_FONT)
    rFonts.set(qn("w:ascii"), LATIN_FONT)
    rFonts.set(qn("w:hAnsi"), LATIN_FONT)
    rtl = OxmlElement("w:rtl")
    rtl.set(qn("w:val"), "1")
    rPr.append(rtl)


def _add_table_rtl(doc: Document):
    section = doc.sections[0]
    section.right_to_left = True


def _parse_inline(text: str):
    """Retourne une liste de tuples (text, bold)."""
    parts = []
    pattern = re.compile(r"\*\*(.+?)\*\*")
    last = 0
    for m in pattern.finditer(text):
        if m.start() > last:
            parts.append((text[last:m.start()], False))
        parts.append((m.group(1), True))
        last = m.end()
    if last < len(text):
        parts.append((text[last:], False))
    if not parts:
        parts = [(text, False)]
    return parts


def _add_paragraph(doc: Document, text: str, size: int = 12, bold: bool = False):
    p = doc.add_paragraph()
    _set_rtl(p)
    for chunk, is_bold in _parse_inline(text):
        run = p.add_run(chunk)
        _set_run_font(run, size_pt=size, bold=(bold or is_bold))
    return p


def _add_heading(doc: Document, text: str, level: int):
    sizes = {1: 22, 2: 18, 3: 16, 4: 14}
    size = sizes.get(level, 13)
    p = doc.add_paragraph()
    _set_rtl(p)
    text = re.sub(r"\*\*(.+?)\*\*", r"\1", text)
    run = p.add_run(text)
    _set_run_font(run, size_pt=size, bold=True)
    run.font.color.rgb = RGBColor(0x0A, 0x1B, 0x3A)
    return p


def _add_table(doc: Document, rows: list[list[str]]):
    if not rows:
        return
    table = doc.add_table(rows=len(rows), cols=len(rows[0]))
    table.style = "Light Grid Accent 1"
    tbl = table._tbl
    tblPr = tbl.tblPr
    bidiVisual = OxmlElement("w:bidiVisual")
    bidiVisual.set(qn("w:val"), "1")
    tblPr.append(bidiVisual)
    for i, row in enumerate(rows):
        is_header = i == 0
        for j, cell_text in enumerate(row):
            cell = table.cell(i, j)
            cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            cell.text = ""
            p = cell.paragraphs[0]
            _set_rtl(p)
            cell_text = re.sub(r"\*\*(.+?)\*\*", r"\1", cell_text)
            run = p.add_run(cell_text)
            _set_run_font(run, size_pt=11, bold=is_header)


def convert(md_path: Path, docx_path: Path) -> None:
    text = md_path.read_text(encoding="utf-8")
    doc = Document()
    _add_table_rtl(doc)

    for section in doc.sections:
        section.top_margin = Cm(2)
        section.bottom_margin = Cm(2)
        section.left_margin = Cm(2.5)
        section.right_margin = Cm(2.5)

    lines = text.splitlines()
    i = 0
    in_code = False
    code_buffer: list[str] = []
    table_buffer: list[list[str]] = []

    def flush_table():
        nonlocal table_buffer
        if table_buffer:
            cleaned = [[c.strip() for c in row] for row in table_buffer if row]
            cleaned = [r for r in cleaned if not all(set(c) <= set(":-") for c in r)]
            _add_table(doc, cleaned)
            table_buffer = []

    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        if stripped.startswith("```"):
            if in_code:
                p = doc.add_paragraph()
                run = p.add_run("\n".join(code_buffer))
                run.font.name = "Consolas"
                run.font.size = Pt(9)
                code_buffer = []
                in_code = False
            else:
                flush_table()
                in_code = True
            i += 1
            continue
        if in_code:
            code_buffer.append(line)
            i += 1
            continue

        if stripped.startswith("|") and stripped.endswith("|"):
            cells = [c for c in stripped.strip("|").split("|")]
            table_buffer.append(cells)
            i += 1
            continue
        else:
            flush_table()

        if not stripped:
            doc.add_paragraph()
            i += 1
            continue

        m = re.match(r"^(#{1,4})\s+(.*)$", stripped)
        if m:
            level = len(m.group(1))
            _add_heading(doc, m.group(2), level)
            i += 1
            continue

        if stripped.startswith(("- ", "* ", "• ")):
            item = stripped[2:]
            p = doc.add_paragraph()
            _set_rtl(p)
            run_marker = p.add_run("• ")
            _set_run_font(run_marker, 12, True)
            for chunk, b in _parse_inline(item):
                run = p.add_run(chunk)
                _set_run_font(run, 12, b)
            i += 1
            continue

        m = re.match(r"^(\d+)\.\s+(.*)$", stripped)
        if m:
            p = doc.add_paragraph()
            _set_rtl(p)
            run_marker = p.add_run(f"{m.group(1)}. ")
            _set_run_font(run_marker, 12, True)
            for chunk, b in _parse_inline(m.group(2)):
                run = p.add_run(chunk)
                _set_run_font(run, 12, b)
            i += 1
            continue

        if stripped.startswith(">"):
            quote_text = stripped.lstrip("> ").strip()
            p = _add_paragraph(doc, quote_text, size=11)
            for run in p.runs:
                run.italic = True
            i += 1
            continue

        if stripped == "---":
            i += 1
            continue

        _add_paragraph(doc, stripped)
        i += 1

    flush_table()
    doc.save(str(docx_path))
    print(f"[OK] {docx_path.name} ({docx_path.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python md-to-docx-ar.py <file.md> [<file2.md> ...]")
        sys.exit(1)
    for p in sys.argv[1:]:
        mdp = Path(p)
        docxp = mdp.with_suffix(".docx")
        convert(mdp, docxp)
