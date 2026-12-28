<a href="https://d0m3n1c0x.github.io/ai-act-hr-readiness-kit/tool/"><img src="site-assets/cover.svg" alt="Which HR tools fall under the AI Act? Of 12 systems, one has to stop now and seven are high-risk." width="100%"></a>

<p align="center">
  <a href="https://d0m3n1c0x.github.io/ai-act-hr-readiness-kit/tool/"><b>Check your own AI systems</b></a> ·
  <a href="https://d0m3n1c0x.github.io/ai-act-hr-readiness-kit/">Read the report</a> ·
  <a href="https://github.com/D0M3N1C0X/ai-act-hr-readiness-kit/raw/main/deliverables/ai_act_hr_register.xlsx">Excel register</a> ·
  <a href="docs/worker-information.md">Worker information pack</a>
</p>

<p align="center"><sub>Runs on <b>Velatura</b>, the fictional company this portfolio's HR projects share: 4,000 people in Milan, Kraków, Munich and Barcelona, one employee file, one org chart (<a href="https://github.com/D0M3N1C0X/hr-people-analytics/tree/main/data#org---the-organisation-the-portfolio-shares">the register</a>). <a href="https://d0m3n1c0x.github.io/cases/one-organisation.html">Read them as one story</a>.</sub></p>

<p align="center">
  <a href="https://github.com/D0M3N1C0X/ai-act-hr-readiness-kit/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/D0M3N1C0X/ai-act-hr-readiness-kit/actions/workflows/ci.yml/badge.svg"></a>
  <img alt="Python 3.12+" src="https://img.shields.io/badge/python-3.12%2B-0071e3">
  <img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-6e6e73">
</p>

<!-- portfolio-status:start · generated from d0m3n1c0x.github.io/map/portfolio.json by tools/map.py; edit there, not here -->
> **Status: prototype.** The rules are read at the source and dated, and the tool classifies your own systems. No lawyer has reviewed the classifications. Last checked: 21 December 2026.
<!-- portfolio-status:end -->

## Why this matters

HR is where the EU AI Act reaches most employers first. Screening CVs, targeting job ads, scoring performance,
allocating shifts, proposing pay rises: Annex III puts all of them on the high-risk list. The Digital Omnibus
(Regulation (EU) 2026/1744) moved the high-risk duties to **2 December 2027**, but two things did not move. The bans
have applied since February 2025, and national labour law already decides whom an employer must tell before an AI
system is used on its workers.

This kit runs the exercise **as an HR advisory team would deliver it**, for the same employer in Italy, Poland,
Germany and Spain as [pay-transparency-readiness-kit](https://github.com/D0M3N1C0X/pay-transparency-readiness-kit):
an inventory of every AI system the HR function uses, the class of each one and why, what each owes and from when,
the notices each country requires, the questions to send each supplier, the AI literacy each system calls for, and a
fundamental rights impact assessment drafted for every high-risk system. The national rules cover nine countries, so
the [browser tool](https://d0m3n1c0x.github.io/ai-act-hr-readiness-kit/tool/) works for an employer in France, the
Netherlands, Ireland, Austria or Belgium too.

> **Synthetic systems, real law.** The organisation is the one in the pay transparency kit (3,443 workers); its twelve
> AI systems are invented to cover the cases an HR function meets. The AI Act and the Omnibus were read in the
> Official Journal, the national rules on the official legal databases or their open-data services, each with its
> status in the [verification register](docs/verification.md): AI Act, Regulation (EU) 2024/1689, as amended by
> Regulation (EU) 2026/1744. Its dates, employer duties and fines, and Italy's AI rules, were last checked on
> 28 December 2026. **Not a certification, and not legal advice.**

## The answer, for the HR director

| | |
|---|---|
| **One system has to stop now.** A video interview pilot in Barcelona infers candidates' emotions from voice and face: prohibited at work since February 2025 (Art. 5(1)(f)), fines up to €35 million or 7% of turnover. | **Seven of twelve systems are high-risk**, from CV screening to the pay review recommender. The duties apply from **2 December 2027**, 404 days from this assessment; for systems already on the market, from their next significant design change (Art. 111(2)). |
| **The attrition model makes the employer a provider.** HR analytics put it into service for the employer's own use, so the provider's duties come with it (Art. 3(3) and 16). The real model, in [hr-people-analytics](https://github.com/D0M3N1C0X/hr-people-analytics), covers 3 of 21 provider duties, partly 10, and misses 8: the analysis is done, the paperwork is not, and its planned version 1.1 ends the grace period. | **AI literacy applies already** to the staff using 11 systems (Art. 4, softened by the Omnibus). Telling people they are talking to an AI is the supplier's duty for 2 (Art. 50(1)); the employer checks it. |
| **Germany's works council is the constraint today**: 11 systems to inform it about, at least 5 that need its agreement before use (BetrVG §87(1) Nr. 6). | **Spain owes the works council the parameters of 7 systems; Italy, a written notice for 1 fully automated system** and a union agreement for a monitoring tool; Poland, two weeks' notice of monitoring. **Since 23 October 2026 Italy also wants a person to take the final decision** where AI helps decide about people: 6 systems, one of which decides alone today (D.lgs. 179/2026, art. 41). |
| **94 questions for the suppliers**, most of them for the six bought high-risk systems: the Article 13 instructions for use, accuracy by group, logs, and a warning before the design change that would end the Article 111(2) grace period. | **28 AI literacy modules to run** across the systems, from basics for every user to oversight training for the named overseers; the record shows the measures taken, as the Omnibus wording asks, not a level reached. |
| **The classification was tested against the Commission's own examples.** On the 21 workplace cases of emotion recognition in its guidelines on prohibited practices, the kit's first questions, read literally, agreed on 13: they banned emotion read from text or from customers and allowed wellbeing and stress monitoring. The questions now follow the guidelines. | **The interview scheduler is the one fragile class**: it rests on three answers (its Annex III area, its Article 6(3) condition and whether it profiles anyone), so its Article 6(4) assessment is the one to document. |
| **Who supervises depends on the country.** Ireland gives HR's AI systems to the Workplace Relations Commission, Germany and Poland to one general authority (Bundesnetzagentur, the new AI Commission); Italy gives market surveillance to ACN and adds a duty of its own to tell workers AI is used (Law 132/2025, art. 11). Verified at the source for 4 of 9 countries; France, the Netherlands, Austria and Belgium have designated no one yet. | **The pay review recommender cannot close the pay gaps on its own.** Run on the pay transparency kit's payroll with a 3% budget, merit designs move the group gap by 0.1 points at most; setting €1.91 million of the same budget aside first for the flagged categories clears all 12 and brings the gap from 17.6% to 15.5%. |
| **The real deadline is the next release.** Of 11 changes in the 2027-2028 release plan, 5 end a system's grace period (a significant change is a substantial modification in substance: recital 177, Art. 3(23)), the first on 10 January 2028; in 3 HR's own change makes the employer the provider (Art. 25(1)). A supplier's roadmap is a compliance document. | **[One-page brief for the board (PDF)](deliverables/brief.pdf)**: five decisions, from stopping the interview pilot to a change gate on every release, with the figures behind each. |
| **No fundamental rights impact assessment is owed**: Article 27 binds public bodies and public-service providers, not a private employer. The kit drafts one for each of the 7 high-risk systems anyway, cross-referred to the DPIA as the Omnibus now allows (Art. 27(4)). | **A public employer running the same register** owes the assessment for every high-risk system, registers each use in the EU database (Art. 26(8)) and has until 2 August 2030 at the latest for systems already in use (Art. 111(2)). |

## Check your own systems

The same register runs in the browser, as a workspace with seven stops:

1. **Systems.** Pick what the tool does from sixteen usual kinds and check the answers it suggests, or load the list you
   already have in Excel or CSV. A question left open stays open: it never counts as a no.
2. **Result.** Each class is a line and each system a stop, with the reason and the dates.
3. **Countries.** Whom to tell in nine countries, before what, and where the number of employees switches a rule off.
4. **Plan.** Every duty with a tick per system, a person, a date and where the proof is.
5. **Changes.** Before a release: does it start the high-risk duties, or make you the provider?
6. **Registers.** Requests for an explanation, each with its deadline and a reply to complete, and incidents with what is
   still owed to the supplier and the authority.
7. **Documents.** The report for management, the notice for each country, the questions for the supplier, a fundamental
   rights impact assessment, the oversight assignment and the literacy plan in Word; the register in Excel; the dates
   for a calendar.

English and Italian, computer and phone. **Nothing leaves the computer**: work that takes weeks is saved in a file on
your own disk, encrypted with your password.

<p align="center"><a href="https://d0m3n1c0x.github.io/ai-act-hr-readiness-kit/tool/"><img alt="The browser tool, on the result of the sample employer: one system to stop, seven high-risk, and a metro map where each class is a line and each system a stop." src="site-assets/tool.webp" width="100%"></a></p>

## What you get

| Deliverable | For | What is in it |
|---|---|---|
| [`ai_act_hr_register.xlsx`](deliverables/ai_act_hr_register.xlsx) | the HR, legal and data protection team | Fourteen sheets: the register with twenty-three answers per system and its class, the obligations each system triggers, the national rules on telling the workers, the questions for each supplier, the literacy modules, the fundamental rights impact assessment, a timeline, the Commission's 21 cases classified by the register, the in-house model's provider file, headcount, settings and a reconciliation sheet. **Every class, obligation, rule, question and module is a live formula**: change an answer, or the kind of employer, and the register follows. |
| [`ai_act_readiness.md`](reports/ai_act_readiness.md) · [online](https://d0m3n1c0x.github.io/ai-act-hr-readiness-kit/) | the HR director and the board | Answer first: the register, what applies when, the notices country by country, the boundary cases, when each system's grace period ends, the next 90 days. |
| [Browser tool](https://d0m3n1c0x.github.io/ai-act-hr-readiness-kit/tool/) | the HR business partner, on the client's own systems | Seven stops, from the list of systems to the documents: classes on a map, whom to tell in nine countries, a plan with names and dates, a check on each release, registers of requests and incidents, six Word documents, an Excel register and a calendar. Work is saved in an encrypted file. Runs in the page, offline too. |
| [`supplier_questionnaire.md`](deliverables/supplier_questionnaire.md) | procurement and the system owners | The questions to send each system's supplier, with the article behind each, ready to send. |
| [`ai_literacy_plan.md`](deliverables/ai_literacy_plan.md) | HR learning and development | Six modules, for whom, what they cover, which systems call for each, and the evidence to keep. |
| [`fria_drafts.md`](deliverables/fria_drafts.md) | the DPO and HR | A fundamental rights impact assessment drafted for each high-risk system, pre-filled from the register and mapped to the DPIA. |
| [`worker-information.md`](docs/worker-information.md) | HR business partners and employee relations | Who to tell, when and what, in Italy, Germany, Spain, Poland, France, the Netherlands, Ireland, Austria and Belgium, with a model notice for each (in Italian for Italy). |
| [One-page brief](deliverables/brief.pdf) | the HR director and the board | Five decisions on one A4 page, built from the register, so it cannot disagree with the report. |
| [`docs/playbook.md`](docs/playbook.md) · [`templates/`](templates/) | HR, employee relations, the DPO, system owners | The routine year round: calendar, reading the results, the board's questions, pitfalls; four forms in English and Italian (change assessment, human oversight, monitoring and incident log, explanation request). |
| [`docs/method.md`](docs/method.md) · [`docs/verification.md`](docs/verification.md) | reviewers | The classification rules and the choices the text leaves open; the source and status of every legal statement. |

## For the people who will use it

| You are | Start with | Then |
|---|---|---|
| HR director or board member | the [brief](deliverables/brief.pdf) | the [report](reports/ai_act_readiness.md), answer first |
| Employee relations | the [worker information pack](docs/worker-information.md), country by country | the register's Workers sheet |
| DPO or legal | the [verification register](docs/verification.md): every statement, its source and status | the [FRIA drafts](deliverables/fria_drafts.md) and the [explanation reply](templates/en/explanation-request.md) |
| HR systems owner | the [change assessment](templates/en/change-assessment.md) for every release | the [supplier questionnaire](deliverables/supplier_questionnaire.md) |
| Overseers of a high-risk system | the [oversight assignment](templates/en/human-oversight-assignment.md) | the [monitoring log](templates/en/ai-incident-log.md) |
| Italian-speaking teams | [templates/it/](templates/it/) | the Italian notice in the worker information pack |

## The judgement calls

- **Profiling closes the Article 6(3) door.** A system in Annex III that profiles people is high-risk whatever narrow
  task it claims; the interview scheduler escapes only because it ranks no one.
- **Building it yourself makes you the provider.** The in-house attrition model is the register's heaviest item
  (Art. 3(3) and 16); the report sets out the three ways out.
- **Already on the market is not a free pass.** Article 111(2) spares a system whose type and model was on the market
  before December 2027 until its design changes significantly; cloud HR software changes often, so the register keeps
  the duties on the list and dates each system's trigger.
- **Boundary cases are named, not hidden.** Shift scheduling is high-risk because it uses past attendance; without it,
  it might not be. Learning recommendations are minimal only while they do not feed promotion or pay.
- **The right to an explanation is dated with the high-risk duties.** Article 86 applies from August 2026, but it
  attaches to a classification that applies from December 2027; the reading is flagged. The same goes for registering
  the use of a system (Article 49).
- **A prohibited system is stopped, not notified.** It triggers no information duty: the notices are for systems that
  stay.
- **An assessment nobody asked for.** A private employer owes no fundamental rights impact assessment; the kit drafts
  one for each high-risk system because a works council, a data protection authority or a court asks the same
  questions.
- **Nine countries, read conservatively.** Whether an HR AI system is a *nouvelle technologie* in France, an
  *important* technological facility in the Netherlands, or touches human dignity in Austria is a judgement; the
  register assumes yes where the system monitors or changes work, and says so.

## Built to be checked

| | |
|---|---|
| **Three engines, one answer** | Python and the workbook's live formulas, reconciled on 864 checks and recalculated in CI by LibreOffice; the browser tool checked against Python on 17,524 values from the twelve systems under each kind of employer, 2,000 random ones and 1,200 planned changes, and used end to end in a real browser; tests change an answer, or the kind of employer, and check the workbook follows |
| **Law read in the original** | the Official Journal for the AI Act, the Omnibus and the GDPR; normattiva, gesetze-im-internet and the BOE for the Italian, German and Spanish rules; the Dutch and Austrian governments' open-data services, the Irish Statute Book, the National Labour Council in Belgium and the Ministry of Labour's official code in France (the Polish rules through secondary sources); a [verification register](docs/verification.md) with the status of each |
| **Reproducible** | one command rebuilds every output; CI fails if a rebuilt file differs from the committed one |

<details>
<summary><b>For engineers: how it fits together, how to run it</b></summary>

```mermaid
flowchart LR
    A[data/ai_systems.csv<br/>twenty-three answers per system] --> R[register.py<br/>class, role, obligations, notices,<br/>questions, literacy]
    H[headcount.csv<br/>from pay-transparency-readiness-kit] --> R
    C[config.py<br/>dates, obligations, national rules] --> R
    R --> X[Excel register<br/>live formulas]
    R --> M[Report + page]
    R --> D[Supplier questionnaire,<br/>literacy plan, FRIA drafts]
    R --> W[web/engine.js<br/>checked on 2,036 cases]
    X --> K{check_workbook.py<br/>formulas = Python?}
```

```bash
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements-dev.txt
python src/run_all.py        # under a second
pytest                       # includes the workbook calculated in pure Python
```

```
├── data/ai_systems.csv          the twelve systems and the twenty-three answers that classify them
├── data/guideline_cases.csv     the Commission's 21 workplace cases of emotion recognition, with paragraph and verdict
├── data/provider_file_s07.csv   the in-house model's provider duties, with the evidence and what is missing
├── data/national_authorities.csv  who supervises the AI Act and the national AI acts, nine countries, with status
├── data/change_log.csv          the 2027-2028 release plan (invented), read by change_control.py
├── data/source/headcount.csv    workers by employer and department (pay-transparency-readiness-kit)
├── src/
│   ├── config.py                dates, obligations, national rules, supplier questions, literacy
│   │                            modules and the FRIA elements, each with its source
│   ├── register.py              classification, role, obligations, notices
│   ├── guideline_cases.py       the classification against the Commission's examples, and its fragility
│   ├── provider_file.py         the in-house model's provider file, checked against hr-people-analytics
│   ├── pay_review.py            the pay review recommender run on the pay transparency kit's payroll
│   ├── change_control.py        when each system's grace period ends, and who becomes provider
│   ├── build_brief.py           the one-page brief
│   ├── build_workbook.py        the Excel register and its reconciliation sheet
│   ├── check_workbook.py        proves the formulas reproduce Python
│   ├── build_report.py          the report and its page
│   ├── build_deliverables.py    supplier questionnaire, literacy plan, FRIA drafts
│   ├── build_web.py             the tool's inputs and the cases its JavaScript is checked on
│   └── run_all.py               the whole pipeline
├── deliverables/                the workbook, the three working documents and the one-page brief
├── reports/                     the report, its HTML page and change_control.csv
├── templates/                   four forms, English and Italian
├── tools/render_brief.py        renders the brief to one A4 page (needs Playwright)
├── web/                         the browser tool (engine.js mirrors register.py)
└── docs/                        method, playbook, verification register, worker information pack
```

</details>

<!-- portfolio-map:start · generated from d0m3n1c0x.github.io/map/portfolio.json by tools/map.py; edit there, not here -->
## Part of one system

<a href="https://d0m3n1c0x.github.io/map/#map-ai-act-hr-readiness-kit"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://d0m3n1c0x.github.io/map/img/ai-act-hr-readiness-kit-dark.svg">
  <img alt="Map of the portfolio with ai-act-hr-readiness-kit highlighted: takes from hr-people-analytics, pay-transparency-readiness-kit, excel-twin; gives to nothing, it is where the chain ends." src="https://d0m3n1c0x.github.io/map/img/ai-act-hr-readiness-kit-light.svg" width="100%">
</picture></a>

**On its own:** The EU AI Act for an HR function in four countries: every AI system classified, what each owes and from when, and whom to tell under national labour law.
**In the system:** It puts the attrition model of people analytics under the law, on the headcount of the pay transparency kit.

| | |
|---|---|
| **Takes from** | [hr-people-analytics](https://github.com/D0M3N1C0X/hr-people-analytics) (attrition model to classify) · [pay-transparency-readiness-kit](https://github.com/D0M3N1C0X/pay-transparency-readiness-kit) (headcount) · [excel-twin](https://github.com/D0M3N1C0X/excel-twin) (the check that every Excel figure matches Python) |
| **Gives to** | the reader: it is where the chain ends |

[See the whole map →](https://d0m3n1c0x.github.io/map/) · every arrow checked against the code
<!-- portfolio-map:end -->

## About

Built by **Domenico Perroni**: HR advisory for the Italian market, people analytics and reward, based in Kraków.
[GitHub](https://github.com/D0M3N1C0X) · [LinkedIn](https://www.linkedin.com/in/domenico-perroni) · [Portfolio](https://d0m3n1c0x.github.io/)

MIT licensed. Reuse anything here.
