"""
The one-page brief for the HR director and the board: deliverables/brief.html, every figure from the register and
the change plan through the same functions the report uses, so the two cannot disagree.

Five decisions, and what the kit cannot say. Built for A4; tools/render_brief.py renders the PDF and refuses to write
it if it runs past one page.
"""
import html

import change_control
import provider_file
import register
from config import D_ANNEX_III, HIGH_RISK, PROHIBITED, ROOT

OUT = ROOT / "deliverables" / "brief.html"
SITE = "https://d0m3n1c0x.github.io/ai-act-hr-readiness-kit/"
WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"]


def day(d) -> str:
    return f"{d.day} {d:%B %Y}"


def lower(name: str) -> str:
    return name if name[:2].isupper() else name[0].lower() + name[1:]


def build() -> str:
    r = register.build()
    s = register.summary(r)
    w = s["worker_rules"]
    banned = r[r["class"] == PROHIBITED].iloc[0]
    provider = r[r["role"] == "Provider and deployer"].iloc[0]
    pf = provider_file.summary()["counts"]
    cc = change_control.assess(r=r)
    ks = change_control.summary(cc)
    pulled = cc[cc["from"].notna() & (cc["under_rules"] != "Prohibited from day one")]
    change_rows = "\n".join(
        f"<tr><td>{html.escape(lower(x.system))}</td><td class=\"why\">{html.escape(x.change)}</td>"
        f"<td class=\"n\">{day(x['from'])}</td><td>{x.employer_provider}</td></tr>" for _, x in pulled.iterrows())
    notices = [("Germany", f"inform the works council about {w['W-DE1']} systems; its agreement for {w['W-DE2']}"),
               ("Spain", f"the works council is owed the parameters of {w['W-ES1']}"),
               ("Italy", f"written notice for {w['W-IT1']} fully automated system; union agreement for "
                         f"{w['W-IT2']} monitoring tool; a person takes the final decision for {w['W-IT3']}"),
               ("Poland", f"two weeks' notice before {w['W-PL1']} monitoring tool")]
    notice_rows = "\n".join(f"<tr><td>{c}</td><td class=\"why\">{html.escape(t)}</td></tr>" for c, t in notices)
    hr = WORDS[s["n_" + HIGH_RISK]]

    page = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI Act readiness brief for HR</title>
<style>
@page {{ size: A4; margin: 10mm 12mm; }}
:root {{ --ink:#1d1d1f; --soft:#424245; --muted:#6e6e73; --line:#d2d2d7; --wash:#f5f5f7; --accent:#0066cc;
  --flag:#c4000f; --flagwash:#fdeceb; }}
* {{ box-sizing: border-box; }}
html {{ -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
body {{ margin: 0 auto; max-width: 186mm; color: var(--ink); background: #fff;
  font: 9pt/1.34 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }}
header {{ display: flex; justify-content: space-between; align-items: baseline; border-bottom: 2px solid var(--ink);
  padding-bottom: 2mm; margin-bottom: 3mm; }}
h1 {{ font-size: 16pt; margin: 0; letter-spacing: -.01em; }}
.meta {{ color: var(--muted); font-size: 8pt; text-align: right; }}
.kpis {{ display: grid; grid-template-columns: repeat(5, 1fr); gap: 2mm; margin-bottom: 2.4mm; }}
.kpi {{ background: var(--wash); border-radius: 2mm; padding: 2mm 2.5mm; }}
.kpi b {{ display: block; font-size: 13pt; letter-spacing: -.01em; }}
.kpi span {{ color: var(--soft); font-size: 7.6pt; }}
h2 {{ font-size: 10.5pt; margin: 2.6mm 0 1mm; display: flex; gap: 2mm; align-items: baseline; }}
h2 .no {{ background: var(--ink); color: #fff; border-radius: 50%; width: 5mm; height: 5mm; font-size: 8pt;
  display: inline-flex; align-items: center; justify-content: center; flex: none; }}
p {{ margin: 0 0 1.3mm; }}
.do {{ border-left: 3px solid var(--accent); padding-left: 2.5mm; }}
.flag {{ background: var(--flagwash); border-left: 3px solid var(--flag); padding: 1.6mm 2.5mm; border-radius: 0 2mm 2mm 0;
  margin-top: 2.4mm; }}
.cols {{ display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; }}
table {{ border-collapse: collapse; width: 100%; font-size: 8.2pt; margin: .8mm 0 1.3mm; }}
th, td {{ padding: .5mm 1.2mm; border-bottom: 1px solid var(--line); text-align: right; }}
th:first-child, td:first-child {{ text-align: left; }}
td.n {{ white-space: nowrap; }}
td.why, th.why {{ text-align: left; }}
th {{ color: var(--muted); font-weight: 600; font-size: 7.4pt; }}
.cant {{ background: var(--wash); border-radius: 2mm; padding: 1.6mm 3mm; margin-top: 2.4mm; }}
.cant ul {{ margin: .6mm 0 0; padding-left: 4mm; }}
footer {{ margin-top: 3mm; padding-top: 1.6mm; border-top: 1px solid var(--line); color: var(--muted); font-size: 7.2pt; }}
a {{ color: var(--accent); text-decoration: none; }}
</style>
</head>
<body>
<main>
<header>
  <h1>AI Act in HR: five decisions</h1>
  <div class="meta">{s["systems"]} AI systems · {s["workers_total"]:,} workers in Milan, Kraków, Munich, Barcelona<br>Reg. 2024/1689 as amended by Reg. 2026/1744</div>
</header>

<div class="kpis">
  <div class="kpi"><b>{s["n_" + PROHIBITED]}</b><span>system to stop now</span></div>
  <div class="kpi"><b>{s["n_" + HIGH_RISK]}</b><span>high-risk systems, all already on the market</span></div>
  <div class="kpi"><b>{D_ANNEX_III.day} {D_ANNEX_III:%b %Y}</b><span>high-risk duties apply</span></div>
  <div class="kpi"><b>{ks["pulled"]} of {ks["changes"]}</b><span>planned changes end the grace period</span></div>
  <div class="kpi"><b>{s["provider"] + ks["become_provider"]}</b><span>where the employer is or becomes provider</span></div>
</div>

<h2><span class="no">1</span>Stop the {html.escape(lower(banned["system"]))} pilot</h2>
<p class="do">It infers candidates' emotions from voice and face, prohibited at work since February 2025 (Art. 5(1)(f);
fines up to €35M or 7% of turnover). <b>Decide:</b> switch it off, delete the scores, tell the supplier and candidates.</p>

<div class="cols">
<section>
<h2><span class="no">2</span>Tell the workers now</h2>
<table>
<thead><tr><th>Country</th><th class="why">Owed today, whatever the AI Act's timetable</th></tr></thead>
<tbody>
{notice_rows}
</tbody>
</table>
<p class="do"><b>Decide:</b> open the Munich works council agenda first: its agreement comes before use.</p>
</section>
<section>
<h2><span class="no">3</span>Decide the {html.escape(lower(provider["system"]))}'s future</h2>
<p>Built in-house, so the employer is its provider. Of {pf["Covered"] + pf["Partly"] + pf["Missing"]} provider duties,
{pf["Covered"]} are covered, {pf["Partly"]} partly and {pf["Missing"]} missing: the analysis is there, the paperwork is not.</p>
<p class="do"><b>Decide:</b> build the provider's file before version 1.1 ships, buy an equivalent, or narrow it to a
team view that profiles no one.</p>
</section>
</div>

<h2><span class="no">4</span>Gate every release</h2>
<p>A high-risk system already on the market comes under the rules with its first significant design change from
{day(D_ANNEX_III)} (Art. 111(2); recital 177; Art. 3(23)). In the 2027-2028 release plan:</p>
<table>
<thead><tr><th>System</th><th class="why">Change</th><th>Under the rules from</th><th>Employer provider</th></tr></thead>
<tbody>
{change_rows}
</tbody>
</table>
<p class="do"><b>Decide:</b> no release goes live on a high-risk system without a written change assessment.</p>

<h2><span class="no">5</span>Put oversight and literacy on record</h2>
<p>For each of the {hr} high-risk systems: named overseers with the competence, training and authority to override
(Art. 26(2)), logs kept six months, monthly monitoring. AI literacy measures for the staff of {s["obligations"]["O01"]}
systems apply now (Art. 4); {sum(s["questions"].values())} questions go to the suppliers.</p>
<p class="do"><b>Decide:</b> one owner per system, accountable for its evidence file by {day(D_ANNEX_III)}.</p>

<div class="flag"><b>Do not plan on the grace period.</b> Three of the changes that end it are HR's own, and each
makes the employer the provider (Art. 25(1)): procurement will not catch them.</div>

<div class="cant"><b>What the kit cannot say</b>
<ul>
<li>Boundary cases under the Commission's final classification guidelines: only a May 2026 draft existed on 3 December 2026.</li>
<li>Whether a supplier's change is significant: that needs its change plan; the kit names the questions.</li>
<li>National enforcement: four of the nine countries had designated no authority.</li>
</ul></div>

<footer>Invented systems at a synthetic employer; the law is read in the Official Journal and the national sources in the
verification register. Report, register workbook, browser tool, method, playbook and templates:
<a href="{SITE}">{SITE.removeprefix("https://")}</a> · github.com/D0M3N1C0X/ai-act-hr-readiness-kit. Not legal advice.</footer>
</main>
</body>
</html>
"""
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(page, encoding="utf-8")
    return page


if __name__ == "__main__":
    build()
