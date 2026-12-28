# Method

How the register classifies a system, decides what it owes and whom to tell, and the choices the text leaves open.
Sources and their status are in [verification.md](verification.md).

## The answers about each system

Every system has the same twenty-three answers in [`data/ai_systems.csv`](../data/ai_systems.csv), with a written
rationale. They are inputs in the workbook's Register sheet, so a reviewer who disagrees with one changes it and sees
the consequences.

| Answer | Values | Used for |
|---|---|---|
| Used in IT / PL / DE / ES / FR / NL / IE / AT / BE; department in scope | Yes/No; a department or All | workers in scope (the four countries with a headcount); which national rules |
| Used on applicants | Yes/No | whether the system reaches workers or only candidates |
| Infers emotions; for medical or safety reasons | Yes/No | Art. 5(1)(f) |
| Annex III point 4 | None, 4(a), 4(b) | Art. 6(2) |
| Profiles people; Art. 6(3) condition | Yes/No; None, (a)-(d) | Art. 6(3) |
| Talks to people | Yes/No | Art. 50(1) |
| Decides or helps decide about people | Yes/No | Art. 26(11), Art. 86 |
| Fully automated; monitors workers | Yes/No | Italy art. 1-bis, Statuto art. 4, Kodeks pracy art. 22³ |
| Employer controls the input data | Yes/No | Art. 26(4) |
| Supplier | Vendor, In-house | Art. 3(3) and (11): who is the provider |
| Type and model on the market before 2 December 2027 | Yes/No | Art. 111(2): when the high-risk duties bite |

## Classification, in order

1. **Prohibited** - infers emotions and is not for medical or safety reasons (Art. 5(1)(f)).
2. **High-risk** - in Annex III point 4 and profiling people; or in Annex III with no Art. 6(3) condition.
3. **Not high-risk (Art. 6(3))** - in Annex III, no profiling, and one of the four conditions met.
4. **Transparency only** - outside Annex III and talks to people (Art. 50(1)).
5. **Minimal risk** - everything else.

The order matters: a prohibited practice is prohibited even if it would also be high-risk, and profiling closes the
Art. 6(3) door whatever the condition claimed.

## The classification put to the test

`src/guideline_cases.py`, report section 8. The Commission's guidelines on prohibited practices (C(2025) 5052 final,
section 7) give twenty-one workplace cases of emotion recognition with a verdict each; `data/guideline_cases.csv`
records their facts (whose emotions, from what data, emotion or physical state, for what purpose) and the verdict,
with the paragraph. Each case becomes the register's two answers as a reader of the question would give them, under
the first wording read literally and under the wording now used, and is classified by `register.classify`. The
first wording disagreed on eight cases; the current wording is written from the guidelines, so its agreement is by
construction. Fragility: every answer that can move a class is changed in turn to each of its other values, and the
system reclassified.

The two questions now read: *Does it infer the emotions of workers or candidates from their face, voice, gestures or
typing?* (not from written text, not tiredness or pain, not an expression counted without reading a feeling, not
customers' emotions; No if the results only serve the worker's own training and never reach HR), and *Is that only
for a medical use, or to protect life and health against a specific danger?* (not wellbeing, stress, burnout or
property).

## The in-house model, as a real case

`src/provider_file.py`, report section 9. The attrition model (S07) exists in
[hr-people-analytics](https://github.com/D0M3N1C0X/hr-people-analytics); its model card is vendored at a pinned commit
and checksum (`data/source/model_card_s07.md`). `data/provider_file_s07.csv` sets the provider's duties of
Regulation (EU) 2024/1689 against that repository's evidence, one row per duty, each *Covered*, *Partly* or
*Missing* with what is missing. A test checks the two repositories agree: the card's class and role are the
register's, and the card answers every supplier question the register would send if the system were bought.

## The pay review recommender under both laws

`src/pay_review.py`, report section 10. The pay transparency kit's payroll and job evaluation are vendored at a
pinned checksum; before any rise the code reproduces that kit's group gap and flagged categories. Four designs share
one budget, 3% of each employer's base pay: rise by rating; a merit matrix of rating times position in the range
(compa-ratio against the role's median full-time base pay in the country, multipliers 1.5, 1.2, 1.0 and 0.6 at 0.92,
1.00 and 1.08); the matrix with a two-point boost for people below 0.92 or on fixed-term contracts; and the matrix
after an equity fund that lifts the lower-paid sex to the other's mean hourly pay in every category flagged before
the review. Gaps are recomputed with the kit's rules (hourly pay level with all components, 5% on hourly or annual
pay). One cycle; components unchanged.

## Who supervises, country by country

`data/national_authorities.csv`, report section 11: for each of the nine countries, the authority that supervises
an employer's HR AI systems under the AI Act, the national act that designates it, when it applies, what it changes
for an HR employer, the source and its status. Rows are *Verified* only where the official text was read in this
environment; a host that refused the connection is named, and the row stays *Secondary* or *Not checked*.

## Obligations

Fifteen obligations, each with the condition that triggers it and the date it applies from
(`OBLIGATIONS` in [`src/config.py`](../src/config.py)). The choices:

- **AI literacy applies to every system in use**, including minimal-risk ones: Art. 4 is about staff, not about risk.
- **Informing workers under Art. 26(7)** is counted for high-risk systems used on employees; for recruitment
  systems the people affected are applicants, who are told under Art. 26(11).
- **The right to an explanation (Art. 86)** is dated with the high-risk duties. Article 86 sits in a chapter that
  applies from 2 August 2026, but it attaches to decisions based on high-risk Annex III systems, a classification in
  Chapter III that applies to them from 2 December 2027. Registering the use of a system (O15, Art. 49(3)) is read the
  same way: Article 49 is outside the sections that Article 113(c) postpones, but it too attaches to that class.
- **The in-house attrition model** carries the provider's duties (Art. 16) because the employer puts it into service
  for its own use (Art. 3(3) and (11)); the register does not list the provider's duties one by one.
- **Systems already on the market (Art. 111(2), as amended by Reg. 2026/1744).** A high-risk system whose type and
  model was on the market or in service before 2 December 2027 falls under the Regulation only once its design
  changes significantly; recital 39 makes the type and model, not the employer's installation, decisive. The register
  shows this in a column of its own and keeps the obligations listed, because a supplier's next major release or a
  retrained in-house model ends the grace period.
- **Who the deployer is** is one answer for the whole organisation (Settings sheet; a choice in the browser tool):
  a private employer, a public body, or a private entity providing public services. The last two owe the
  fundamental rights impact assessment (O14, Art. 27(1)); a public body also registers its use of each high-risk
  system and may not use an unregistered one (O15, Art. 26(8), 49(3)), and its systems already on the market comply
  by 2 August 2030 whatever their design changes (Art. 111(2), last sentence, read as covering a public body's
  systems). The dry run's employer is private.
- **Annex III point 3** (education and vocational training) is ruled out for the learning recommendations: it covers
  training institutions, and the courses suggested do not feed promotion or pay.

## Telling the workers

Twenty-one national rules (`WORKER_RULES`), each tied to the answers:

| Rule | Triggered when the system is used in the country and |
|---|---|
| IT art. 1-bis | used on employees, fully automated, and high-risk or monitoring workers (applicants who are hired are told at hiring) |
| IT Statuto art. 4 | monitors workers |
| IT D.lgs. 179/2026 art. 41 | decides about people: a person takes the final decision; selection is out, hiring is in |
| IT D.lgs. 179/2026 art. 42 | monitors workers, or is used on employees and high-risk: it affects how work is done |
| DE §90 and §80(3) | used in Germany at all: every system changes how HR staff or others work |
| DE §87(1) Nr. 6 | monitors workers, or is used on employees and high-risk; a minimum, since courts read "able to monitor" broadly |
| DE §95 | Annex III 4(a), profiling and deciding about people: it applies selection criteria (§95(1); §95(2a) where AI helps draw them up) |
| ES art. 64.4.d | high-risk: it affects decisions on working conditions or access to employment |
| PL art. 22³ | monitors workers |
| FR L2312-38 al. 1-2, L2312-8 | used in France at all: every HR AI system helps recruit or processes personnel data |
| FR L2312-38 al. 3 | monitors workers |
| FR L1221-8/9, L1222-3/4 | used in France at all: each candidate or employee is told before a method is used on them |
| NL art. 25(1)(k) | used in the Netherlands at all; whether the facility is *important* is a judgement |
| NL art. 27(1)(g), (k), (l) | used on employees: it processes staff personal data |
| NL art. 27(1)(e) | Annex III 4(a), profiling and deciding about people: it puts hiring or promotion policy into practice |
| IE 2006 Act | monitors workers, or is used on employees and high-risk: it changes work organisation |
| AT §91(2), §96a | used on employees: it processes employee data beyond general details |
| AT §96(1) Z 3 | monitors workers: read as touching human dignity |
| BE CCT 39 | monitors workers, or is used on employees and high-risk: collective consequences for work |
| BE CCT 81 | monitors workers: read as covering network communication data |

A prohibited system triggers none of them: it has to stop, not be notified. Size thresholds (50 employees in France,
the Netherlands, Ireland and Belgium; five in Austria) are stated in each rule's text rather than computed: the
register does not hold headcount for these countries. The browser tool asks for it and applies them (`MIN_STAFF`).

## Questions for the supplier

Sixteen questions (`VENDOR_QUESTIONS`), each asking for a fact the employer needs to meet a duty and only the
supplier holds: the Article 13(3) contents of the instructions for use, logs, incident contacts, the information for
the DPIA and for the national notices, and a warning before a significant design change, which ends the grace period
of Article 111(2). A question applies when its condition holds and the system is bought (`register.asks`); for an
in-house system the team that built it answers. The questionnaire is written system by system in
`deliverables/supplier_questionnaire.md`.

## AI literacy

Six modules (`LITERACY`), each for a group of people and triggered by the system's answers: everyone who uses a
system in use; the named overseers of high-risk systems; the people who decide about others with one; managers of
systems that monitor workers; owners of systems that talk to people; and the team that built an in-house high-risk
system. Article 4 as replaced by Reg. 2026/1744 asks for measures, taking into account the people's knowledge and
the context, and expressly not a guaranteed level: the evidence kept is what was done, for whom, and when.

## The fundamental rights impact assessment

Article 27(1) lists six elements. Since Reg. 2026/1744, where the DPIA already meets one, the assessment may
cross-refer to it or include the relevant part (Art. 27(4) as replaced). `FRIA_ELEMENTS` maps each element to the
section of a GDPR Article 35(7) assessment that usually holds it, and to where the register already has the facts.
The mapping is the kit's reading. `deliverables/fria_drafts.md` drafts one assessment per high-risk system from the
register's answers, with what only the employer knows left in brackets.

## When the grace period ends

`src/change_control.py`, report section 12, `reports/change_control.csv`. Every high-risk system in the register
was on the market before 2 December 2027, so the high-risk rules reach it only with its first significant design
change from that date (Art. 111(2) as replaced). The module reads each planned change in `data/change_log.csv`
against a fixed table of change types (`CHANGE_TYPES`), each with its verdict, its basis and how certain it is:

| Change | Significant? | If HR makes it | Basis |
|---|---|---|---|
| New model or software architecture | Yes | HR becomes provider | Recital 128; Art. 3(23) |
| New input data or features | Judgement: assumed yes until the provider shows otherwise | HR becomes provider | Art. 3(23), Art. 10 |
| Retraining within the documented change plan | No | - | Art. 43(4); interpretation for legacy systems |
| Bug fixes, patches, interface | No | - | Art. 3(23) |
| Configuration within the instructions for use | No | - | Art. 26(1) |
| Same system to new countries or teams | No; national notices apply | - | - |
| New purpose for a high-risk system | Yes | HR becomes provider | Art. 3(23), recital 177, Art. 25(1)(b) |
| HR retrains a supplier's model | Yes | HR becomes provider | Art. 3(23), 25(1)(b) |
| A non-high-risk system put to an Annex III use | Yes: it becomes high-risk | HR becomes provider | Art. 25(1)(c) |
| Emotion recognition added | Prohibited, whatever the date | - | Art. 5(1)(f) |

A significant change before 2 December 2027 leaves the grace period running (the type and model is placed on the
market before the date); from that date it ends it. A system repurposed to a high-risk use is high-risk from the
repurposing. The table lives in Python only: the workbook and the browser tool do not carry it.

## Two engines, one answer

`src/register.py` computes the class, the role, the workers in scope and every obligation and rule; the workbook
recomputes all of them with live formulas written as the same tests in the same order, and its Reconciliation sheet
checks every pair. CI recalculates the workbook with LibreOffice; the tests calculate it in pure Python with
[excel-twin](https://github.com/D0M3N1C0X/excel-twin), and check that changing an answer reclassifies a system in
the workbook. Answers must be spelled exactly as allowed (`register.validate`): Excel compares text without regard to
case and Python does not, so a stray "yes" would let them disagree. The browser tool's `web/engine.js` is checked
against Python on the twelve systems under each kind of deployer and on 2,000 random systems under a random one:
classes, timing, obligations, national rules, questions and literacy modules.
