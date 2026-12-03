"""Rebuilds every output from data/: the register workbook, the report and its page, the supplier questionnaire, the
literacy plan, the draft impact assessments, the change-control table, the browser tool's inputs and
the one-page brief. Takes a few seconds."""
import time

import build_brief
import build_deliverables
import build_report
import build_web
import build_workbook

if __name__ == "__main__":
    t0 = time.time()
    m = build_workbook.build()
    print(f"workbook -> deliverables/ai_act_hr_register.xlsx ({len(m.checks)} reconciliation checks)")
    build_report.main()
    build_deliverables.main()
    build_web.main()
    build_brief.build()
    print("brief -> deliverables/brief.html (render the PDF with tools/render_brief.py)")
    print(f"done in {time.time() - t0:.1f}s")
