"""The one-page brief: rendered from the current HTML, one page, rebuilt byte for byte, and quoting the report."""
import hashlib
import re

import build_brief
import change_control
import register
from config import REPORTS, ROOT

DELIV = ROOT / "deliverables"


def test_pdf_was_rendered_from_the_current_brief():
    recorded = (DELIV / "brief.pdf.sha256").read_text().split()[0]
    assert recorded == hashlib.sha256((DELIV / "brief.html").read_bytes()).hexdigest(), (
        "deliverables/brief.html changed: run python tools/render_brief.py")


def test_pdf_is_one_page():
    pdf = (DELIV / "brief.pdf").read_bytes()
    assert len(re.findall(rb"/Type\s*/Page(?!s)", pdf)) == 1


def test_brief_is_rebuilt_byte_for_byte():
    before = (DELIV / "brief.html").read_text(encoding="utf-8")
    try:
        assert build_brief.build() == before
    finally:
        (DELIV / "brief.html").write_text(before, encoding="utf-8")


def test_brief_carries_the_report_figures():
    page = (DELIV / "brief.html").read_text(encoding="utf-8")
    md = (REPORTS / "ai_act_readiness.md").read_text(encoding="utf-8")
    s = register.summary(register.build())
    k = change_control.summary(change_control.assess())
    assert f"<b>{k['pulled']} of {k['changes']}</b>" in page
    assert f"Of {k['changes']} changes planned for 2027-2028, {k['pulled']} bring" in md
    assert f"<b>{s['n_High-risk']}</b>" in page
    assert f"about {s['worker_rules']['W-DE1']} systems" in page and f"about {s['worker_rules']['W-DE1']} systems" in md
