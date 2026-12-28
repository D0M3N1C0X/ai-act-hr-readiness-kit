# AI Act readiness for HR: what the employer must do, by when, and whom to tell

**Scope:** the 12 AI systems the HR function uses at an employer in Italy, Poland, Germany and Spain, with 3,443 workers
**Method:** each system classified from the answers in the register, in Python and in a live Excel model, reconciled cell by cell
**Law:** Regulation (EU) 2024/1689 as amended by Regulation (EU) 2026/1744, both read in the Official Journal; national rules on informing and consulting workers in nine countries: the employer's four, and France, the Netherlands, Ireland, Austria and Belgium for anyone running the tool

> A dry run, not legal advice. The organisation is the one in [pay-transparency-readiness-kit](https://github.com/D0M3N1C0X/pay-transparency-readiness-kit); its AI systems are invented to cover the cases an HR function meets. Boundary cases are named as such.

## The answer

- **One system has to stop now.** The video interview analysis pilot in Barcelona infers candidates' emotions from their voice and face. Inferring emotions in the workplace has been prohibited since 2 February 2025 unless it is for medical or safety reasons (Art. 5(1)(f)); the fine reaches €35 million or 7% of worldwide turnover (Art. 99(3)).
- **Seven systems are high-risk**: CV screening and ranking, targeted job advertising, customer service performance analytics, shift scheduling optimiser, attrition-risk model, pay review recommender, internal mobility matching. The high-risk duties apply from 2 December 2027, 404 days from this assessment, after the Digital Omnibus moved them from 2 August 2026. A system whose type and model was already on the market by then falls under them only when its design changes significantly (Art. 111(2), as amended); all seven are in that position. Cloud HR software changes often, so the safe plan is December 2027.
- **The attrition-risk model makes the employer a provider.** HR analytics put it into service for the employer's own use, so the employer carries the provider's duties as well as the user's: quality management, technical documentation, conformity assessment and registration (Art. 3(3) and 16). It is the heaviest single item in the register.
- **One duty already applies to every system in use.** AI literacy for the staff who use 11 systems (Art. 4, since February 2025, now worded as measures to take rather than a level to guarantee). Telling people they are talking to an AI is the supplier's duty for 2 systems (Art. 50(1), since August 2026); the employer checks it is switched on.
- **The real deadline is the next release.** Of 11 changes planned for 2027-2028, 5 bring a system under the high-risk rules, the first on 10 January 2028, and in 3 HR's own change makes the employer the provider (Art. 25(1)); one supplier feature would be prohibited emotion recognition (section 12).
- **Telling the workers is already national law, whatever the AI Act's timetable.** In Germany the works council has to be informed about 11 systems and agree to at least 5 before they are used; in Spain it is owed the parameters of 7; in Italy 1 fully automated system needs a written notice to each worker and the unions, and 1 monitoring tool needs a union agreement, and since 23 October 2026 a person has to take the final decision for 6 systems that decide about people, or it is void (D.lgs. 179/2026, art. 41); in Poland 1 monitoring tool needs two weeks' notice.

## 1. The register

| System | HR function | Class | Role | Workers in scope |
|---|---|---|---|---|
| CV screening and ranking | Recruitment | High-risk | Deployer | 3,443 |
| Targeted job advertising | Recruitment | High-risk | Deployer | 3,443 |
| Video interview analysis | Recruitment | Prohibited | Deployer | 493 |
| Interview scheduling assistant | Recruitment | Not high-risk (Art. 6(3)) | Deployer | 3,443 |
| Customer service performance analytics | Performance | High-risk | Deployer | 996 |
| Shift scheduling optimiser | Workforce planning | High-risk | Deployer | 851 |
| Attrition-risk model | Retention | High-risk | Provider and deployer | 3,443 |
| Pay review recommender | Reward | High-risk | Deployer | 3,443 |
| HR service chatbot | HR service | Transparency only | Deployer | 3,443 |
| Learning recommendations | Learning | Minimal risk | Deployer | 3,443 |
| Writing and translation assistant | HR service | Minimal risk | Deployer | 282 |
| Internal mobility matching | Talent | High-risk | Deployer | 3,443 |

*Workers in scope: employees of the employers and departments where the system is used. Recruitment systems also reach applicants, who are not counted. The same register runs on any list of systems in the [browser tool](https://d0m3n1c0x.github.io/ai-act-hr-readiness-kit/tool/).*

How the class is decided, in this order:

1. **Prohibited** if the system infers emotions at work and is not there for medical or safety reasons (Art. 5(1)(f)).
2. **High-risk** if it is used for recruitment or selection (Annex III 4(a)), or for decisions on terms of work, promotion, termination, allocating tasks based on individual behaviour or personal traits, or monitoring and evaluating people (4(b)), unless one of the four conditions of Art. 6(3) applies; a system that profiles people is high-risk in every case.
3. **Not high-risk under Art. 6(3)** if it is in Annex III but only performs a narrow procedural or preparatory task, or improves or checks a human decision, without profiling. The provider documents why.
4. **Transparency only** if it talks to people (Art. 50(1)); otherwise **minimal risk**, with AI literacy as the one duty.

## 2. What applies, and when

| Obligation | Article | From | Systems | Status |
|---|---|---:|---:|---|
| AI literacy of the staff who operate or use it | Art. 4 | 2 February 2025 | 11 | In force |
| Stop the prohibited use | Art. 5(1)(f) | 2 February 2025 | 1 | In force |
| People told they are talking to an AI: the supplier's duty, checked by the employer | Art. 50(1) | 2 August 2026 | 2 | In force |
| Use as instructed, with named human oversight | Art. 26(1)-(2) | 2 December 2027 | 7 | Ahead |
| Input data relevant and representative | Art. 26(4) | 2 December 2027 | 7 | Ahead |
| Monitor; report risks and serious incidents; suspend | Art. 26(5) | 2 December 2027 | 7 | Ahead |
| Keep the logs for at least six months | Art. 26(6) | 2 December 2027 | 7 | Ahead |
| Tell workers' representatives and affected workers before use | Art. 26(7) | 2 December 2027 | 5 | Ahead |
| Data protection impact assessment built on the provider's information | Art. 26(9); GDPR Art. 35 | 2 December 2027 | 7 | Ahead |
| Tell the people decisions are made about | Art. 26(11) | 2 December 2027 | 6 | Ahead |
| Explain a decision on request | Art. 86 | 2 December 2027 | 6 | Ahead |
| Provider duties for a system built in-house | Art. 3(3), 16 | 2 December 2027 | 1 | Ahead |
| Not-high-risk assessment documented | Art. 6(4) | 2 December 2027 | 1 | Ahead |
| Fundamental rights impact assessment before first use, results notified | Art. 27(1)-(4) | 2 December 2027 | 0 | Ahead |
| Register the use in the EU database; do not use an unregistered system | Art. 26(8), 49(3) | 2 December 2027 | 0 | Ahead |

Considered and not applicable:

- **Fundamental rights impact assessment for credit and insurance systems** (Art. 27(1); Annex III 5(b)-(c)). Owed whatever the deployer for credit scoring and life and health insurance pricing; no HR system is one of them. For public bodies and public-service entities it is obligation O14.
- **Annex III point 3, education and vocational training** (Annex III, 3). Covers education and vocational training institutions; an employer's course suggestions that do not feed promotion or pay are not in it.

## 3. Telling the workers, country by country

The AI Act adds its own duty for high-risk systems from December 2027: inform workers' representatives and the affected workers before use (Art. 26(7)), for 5 systems here. The national rules below apply now, and they reach further than the AI Act's high-risk list.

**IT · Milan**

- **Information on fully automated decision or monitoring systems** (D.lgs. 152/1997 art. 1-bis co. 1-6; L. 132/2025 art. 11): Shift scheduling optimiser. In writing, to each worker and to the union representatives (RSA/RSU): the aspects of the job affected, purposes, logic and functioning, data and main parameters, control and correction measures, accuracy, robustness and cybersecurity, possible discriminatory effects; in a structured, machine-readable format; before work starts; at least 24 hours before any change to that information.
- **Agreement or authorisation for tools that allow remote monitoring** (Statuto dei lavoratori, art. 4): Customer service performance analytics. Only for organisational and production needs, safety or protection of company assets, and with an agreement with the union representatives or, failing that, authorisation by the labour inspectorate; tools used to do the work and attendance records are exempt; the data can be used only with adequate information to workers; before the tool is installed.
- **No final decision on the employment relationship by automated processing alone** (D.lgs. 179/2026 art. 41(1), (3), (4)): CV screening and ranking, Customer service performance analytics, Shift scheduling optimiser, Attrition-risk model, Pay review recommender, Internal mobility matching. A natural person with effective, autonomous power takes the final decision on hiring, changing or ending the relationship, on discipline and on performance evaluation; the worker's consent is no exception, and a decision taken by the system alone is void. Searching for and selecting candidates is not a final decision. Give the information of art. 1-bis of D.lgs. 152/1997 first and, on request, explain through a person what the AI contributed and its main parameters; now, since 23 October 2026; the information before the processing starts.
- **AI in the health and safety risk assessment, with information and training** (D.lgs. 179/2026 art. 42(2)-(3); D.lgs. 81/2008 art. 28): Customer service performance analytics, Shift scheduling optimiser, Attrition-risk model, Pay review recommender, Internal mobility matching. Assess in the risk assessment document (DVR) the systems that affect how work is organised, its pace, how it is done or safety decisions, and inform and train the workers on the risks specific to AI; now, since 23 October 2026; before the system is used on the work.

**PL · Kraków**

- **Notice of monitoring other than video** (Kodeks pracy art. 22³ §4 with art. 22² §§6-10): Customer service performance analytics. Allowed only where needed for full use of working time and proper use of work tools; purpose, scope and method in the workplace rules; at least two weeks before it starts; new hires in writing before they start.

**DE · Munich**

- **Information and consultation on planned AI in work procedures** (BetrVG §90(1) Nr. 3, §90(2)): CV screening and ranking, Targeted job advertising, Interview scheduling assistant, Customer service performance analytics, Shift scheduling optimiser, Attrition-risk model, Pay review recommender, HR service chatbot, Learning recommendations, Writing and translation assistant, Internal mobility matching. Inform the works council with the documents, and consult it while its views can still change the plan; at the planning stage.
- **Co-determination on technical devices able to monitor conduct or performance** (BetrVG §87(1) Nr. 6): Customer service performance analytics, Shift scheduling optimiser, Attrition-risk model, Pay review recommender, Internal mobility matching. A works agreement; without it the system cannot lawfully be used. Courts read 'able to' broadly, so systems that log identifiable use may also need one; before introduction.
- **Co-determination on selection guidelines** (BetrVG §95(1); (2a) where AI helps draw them up): CV screening and ranking, Internal mobility matching. Works council consent to the selection criteria the system applies; before use in hiring, transfer or dismissal decisions.
- **An expert for the works council, deemed necessary for AI** (BetrVG §80(3)): CV screening and ranking, Targeted job advertising, Interview scheduling assistant, Customer service performance analytics, Shift scheduling optimiser, Attrition-risk model, Pay review recommender, HR service chatbot, Learning recommendations, Writing and translation assistant, Internal mobility matching. An expert, agreed with the employer as to person, subject and cost; for AI its necessity is presumed; when the works council assesses the system.

**ES · Barcelona**

- **Information on the parameters of algorithms affecting work** (Estatuto de los Trabajadores art. 64.4.d): CV screening and ranking, Targeted job advertising, Customer service performance analytics, Shift scheduling optimiser, Attrition-risk model, Pay review recommender, Internal mobility matching. The parameters, rules and instructions the system is based on, to the works council; with the periodicity that applies; before use is the prudent reading.

**Five more countries, for an employer elsewhere.** The register also holds 12 rules for France, Netherlands, Ireland, Austria and Belgium: the CSE in France (information before recruitment techniques and automated HR processing are used, consultation before monitoring), the works council's advice and consent in the Netherlands (void without consent), consent in Austria (one replaceable by the conciliation board, one not), three months' notice for a new technology in Belgium, and Ireland's information and consultation forum where one exists. None applies to this employer; the [browser tool](https://d0m3n1c0x.github.io/ai-act-hr-readiness-kit/tool/) runs them on any list of systems.

The [worker information pack](../docs/worker-information.md) has, for each country, who to tell, what the notice must contain and a model text.

## 4. What to ask each supplier

Most deployer duties can only be met with facts the supplier holds. The register turns them into 16 questions and sends each system's supplier the ones its class calls for: 94 in all, most of them for the 6 bought high-risk systems. In-house systems are asked of the team that built them.

| Question | Article | Systems |
|---|---|---:|
| Send the instructions for use, with every item Article 13(3) lists | Art. 13(2)-(3); 26(1) | 6 |
| State the accuracy, robustness and cybersecurity levels the system was tested against, with the metrics, and the circumstances known to affect them | Art. 13(3)(b)(ii)-(iii) | 6 |
| Give the system's performance for the groups of people it is used on | Art. 13(3)(b)(v) | 6 |
| Describe the human oversight measures and the tools that help interpret the output | Art. 13(3)(d); 14; 26(2) | 6 |
| Specify the input data the system expects, and the data it was trained, validated and tested on | Art. 13(3)(b)(vi); 26(4) | 6 |
| Explain how we collect, store and read the logs, and confirm they can be kept at least six months | Art. 12; 13(3)(f); 26(6) | 6 |
| List the changes pre-determined at conformity assessment and commit to tell us before any significant design change | Art. 13(3)(c); 111(2) | 6 |
| Name the contact and the procedure for reporting risks and serious incidents | Art. 26(5); 72; 73 | 6 |
| Provide the information we need for the data protection impact assessment | Art. 13; 26(9); GDPR Art. 35 | 6 |
| Explain what the system can show to explain an individual output | Art. 13(3)(b)(iv); 86 | 5 |
| Confirm the conformity assessment, the EU declaration of conformity, the CE marking and the registration in the EU database | Art. 16(f)-(i); 47-49 | 6 |
| Send the documented assessment that the system is not high-risk, and its registration | Art. 6(4); 49(2) | 1 |
| Confirm people are told they are dealing with an AI, and put it in the contract | Art. 50(1) | 2 |
| Confirm the system does not infer emotions, and will not without telling us first | Art. 5(1)(f) | 10 |
| Provide the logic, main parameters and data categories the national notices to workers require | IT D.lgs. 152/1997 art. 1-bis co. 2; ES ET art. 64.4.d; AT ArbVG §91(2) | 6 |
| Provide training material for the people who will operate and use it | Art. 4 | 10 |

The [supplier questionnaire](../deliverables/supplier_questionnaire.md) lists them system by system, ready to send.

## 5. AI literacy: who learns what

Since the Digital Omnibus, Article 4 asks providers and deployers to *take measures to support* the AI literacy of the people who operate and use their systems, taking into account their knowledge and the context, without guaranteeing any level. The register maps each system to the modules its answers call for:

| Module | For whom | Systems |
|---|---|---:|
| Working with this system | Everyone who operates or uses it | 11 |
| Overseeing a high-risk system | The named overseers | 7 |
| Decisions about people | Recruiters, managers and HR business partners who decide | 6 |
| Monitoring and workers' rights | Line managers and HR operations | 1 |
| AI that talks to people | The owners of chatbots and assistants | 2 |
| Building a high-risk system | The data and IT team that built it | 1 |

Evidence to keep: date, material and attendance for each module and person: the measures taken, not a level reached (Art. 4(1) as replaced by Reg. 2026/1744). The [literacy plan](../deliverables/ai_literacy_plan.md) gives the modules per system.

## 6. The fundamental rights impact assessment

**Not owed here, drafted anyway.** Article 27 asks for the assessment before the first use of a high-risk system by bodies governed by public law and private entities providing public services (and by deployers of credit and life and health insurance systems, which no HR system is). The deployer here is a private employer, so obligation O14 is off; the kit still drafts the assessment for its 7 high-risk systems, because the questions it asks are the ones a works council, a data protection authority or a court will ask, and because a public employer running the tool will owe it.

Since Regulation 2026/1744 the assessment may cross-refer to the data protection impact assessment where that already covers an element (Art. 27(4) as replaced). The six elements, and the section of a GDPR Article 35(7) assessment that usually holds each:

| Art. 27(1) | Element | DPIA (Art. 35(7)) | In the kit |
|---|---|---|---|
| (a) | The deployer's processes in which the system is used, in line with its intended purpose | 35(7)(a) | Register: HR function and rationale |
| (b) | The period of time and the frequency of use | 35(7)(a) | To complete: not in the register |
| (c) | The categories of people and groups likely to be affected | 35(7)(a), (c) | Register: applicants or employees, countries, department, workers in scope |
| (d) | The specific risks of harm to them, using the provider's Article 13 information | 35(7)(c) | Supplier answers V02-V03; the boundary cases in the report |
| (e) | How the human oversight measures of the instructions for use are put in place | 35(7)(d) | Obligation O04; supplier answer V04; literacy module L02 |
| (f) | The measures if the risks materialise: internal governance and complaint mechanisms | 35(7)(d) | Obligations O06 and O11; supplier answer V08 |

A public body also registers its use of each high-risk system in the EU database and may not use one the provider has not registered (Art. 26(8), 49(3)), and its legacy systems comply by 2 August 2030 whatever their design changes (Art. 111(2)). The [draft assessments](../deliverables/fria_drafts.md) are pre-filled from the register, one per high-risk system.

## 7. The judgement calls

- **Shift scheduling is a boundary case.** On availability and certified skills alone it might not evaluate anyone; past attendance makes it allocate tasks on individual behaviour, which is profiling. The register classifies it as high-risk, and a supplier that drops attendance from the inputs would change the answer.
- **The interview scheduler is not high-risk, on the provider's word.** It performs a narrow procedural task (Art. 6(3)(a)), but the documented assessment is the provider's to make (Art. 6(4)); the employer should hold a copy, and revisit it if the tool starts ranking candidates.
- **The pay review recommender sits under two laws.** It is high-risk under the AI Act (Annex III 4(b)), and its pay-setting criteria must be objective and gender-neutral under the Pay Transparency Directive (Art. 4(4) and 6(1)), whose categories and 5% screen are in [pay-transparency-readiness-kit](https://github.com/D0M3N1C0X/pay-transparency-readiness-kit).
- **Learning recommendations stay minimal only while they do not count.** If course completion fed promotion or pay, the system would move into Annex III 4(b).
- **The right to an explanation (Art. 86)** is in a chapter that applies from August 2026, but it attaches to decisions based on high-risk Annex III systems, a classification that applies from December 2027. The register dates it with the high-risk duties, and the registration of Art. 49 with them for the same reason; the reading should be confirmed. It also applies only where Union law gives no such right already (Art. 86(3)), and GDPR Art. 15(1)(h) and 22 often do.
- **Systems already in use and Article 111(2).** The grace period follows the type and model, not the employer's installation (recital 39 of Reg. 2026/1744): a system on the market before 2 December 2027 stays outside the high-risk duties until its design changes significantly. The register keeps the duties on the list, because a supplier's next major release, or a retrained in-house model, ends the grace period.
- **Applicant-only systems and Italy's notice.** Art. 1-bis of D.lgs. 152/1997 informs the worker, so the register leaves out systems used only on applicants, such as ad targeting; candidates who are hired are told at hiring. A cautious employer tells them anyway.
- **Italy's new decree bites on the shift scheduling optimiser.** Since 23 October 2026 the final decisions on hiring, changing or ending the relationship, on discipline and on performance evaluation cannot be taken by automated processing alone, whatever the worker agreed to, and one taken that way is void (D.lgs. 179/2026, art. 41). The scheduler publishes shifts with no one approving them: whether a shift is a decision that *changes the relationship* is open, so the register flags it and the safe answer is a named person who approves the roster in Milan. Selecting candidates is expressly not a final decision; hiring one is.
- **Data protection law does not wait for 2027.** A data protection impact assessment is already owed for high-risk processing of employees' data (GDPR Art. 35); from December 2027 the AI Act adds that it must use the provider's information (Art. 26(9)). For fully automated systems, GDPR Art. 22 already limits decisions based solely on automated processing.
- **Germany's co-determination is the binding constraint now.** A system able to monitor conduct or performance needs a works agreement before it is introduced (BetrVG §87(1) Nr. 6); 5 systems here process performance data of workers in Munich, and courts read "able to" broadly enough that a chatbot or assistant logging who used it may need one too.

- **The new countries' rules are read conservatively.** Whether an HR AI system is a *nouvelle technologie* (France), an *important* technological facility (Netherlands), a system touching human dignity (Austria) or an *investment* in a new technology (Belgium) is a judgement; the register assumes yes where the system monitors or changes work, and names it in the verification register.

## 8. The classification put to the test

The Commission's guidelines on prohibited practices (Commission Guidelines on prohibited artificial intelligence practices established by Regulation (EU) 2024/1689 (AI Act), C(2025) 5052 final, 29 July 2025, section 7) work through 21 workplace cases of emotion recognition, each with a verdict. Each case was turned into the answers the register asks and classified. **With the questions as this kit first worded them, read literally, the register agreed with the Commission on 13 of 21**, and it was wrong both ways: it would have banned 4 systems the guidelines allow and allowed 4 they ban.

| Case | Guidelines | Verdict | First wording |
|---|---|---|---|
| A system infers emotions from written text to set the tone of an article | para. 251 | Not prohibited | Prohibited |
| The same call centre system used only for the worker's own training, and the results never reach HR or any assessment | para. 254 | Not prohibited | Prohibited |
| A call centre uses voice recognition to track its customers' emotions, such as anger or impatience | para. 254 | Not prohibited | Prohibited |
| A supermarket or bank uses cameras to spot suspicious customers, with no employee tracked | para. 254 | Not prohibited | Prohibited |
| A system detects burnout or depression at the workplace | para. 257 | Prohibited | Not prohibited |
| Emotion recognition assesses employees' wellbeing, motivation or job satisfaction | para. 263 | Prohibited | Not prohibited |
| A digital assistant measures employees' anxiety from stress levels, or their boredom | para. 263 | Prohibited | Not prohibited |
| Staff emotions are inferred to protect property against theft or fraud | para. 258 | Prohibited | Not prohibited |

- **"From words" was wrong.** The prohibition covers emotions inferred from biometric data, face, voice, gestures, typing; sentiment read from written text is outside it (paras 250-251). So is the emotion of a customer (para. 254), and an emotion read only for the worker's own training, if the results never reach HR (para. 254).
- **"Medical or safety" was too wide.** Wellbeing, stress, burnout and motivation do not count, nor does protecting property (paras 257-258, 263); a medical use or a specific danger to life and health does.
- **The questions are now worded from the guidelines**, in the register, the workbook and the browser tool, and the 21 cases agree. That agreement is by design, not a second test: the value of the exercise is the eight cases the first wording got wrong.
- **How much each class rests on.** Changing each answer in turn: every system would turn prohibited if it inferred emotions; every high-risk system would drop to minimal risk outside Annex III, and nothing else moves it; the chatbot and the assistants move only if they enter Annex III, or start or stop talking to people. The interview scheduling assistant (S04) is the one class that rests on three answers inside Annex III: its area, its Article 6(3) condition and whether it profiles anyone. Its assessment is the one to document and keep (Art. 6(4)), and to redo if the tool starts ranking candidates. 
- **Not yet tested: the Annex III boundary.** The Commission's draft guidelines on high-risk classification (May 2026, under consultation) could not be read in this session; the high-risk cases follow the text of Article 6 and Annex III.

## 9. The in-house model, as a real case

The attrition model (S07) is the register's one in-house high-risk system, so the employer is its provider. It exists: [hr-people-analytics](https://github.com/D0M3N1C0X/hr-people-analytics) built it, tested it on quarters it never saw, audited it by sex, age, country and working time, and wrote [its model card](https://github.com/D0M3N1C0X/hr-people-analytics/blob/main/docs/model_card.md), which answers the register's supplier questions as the provider. Set against the provider's duties in Regulation (EU) 2024/1689, **3 of 21 are covered, 10 partly and 8 missing.**

| Duty | Article | Status | What is missing |
|---|---|---|---|
| Risk management system: known and foreseeable risks identified, estimated and mitigated across the lifecycle | Art. 9 | Partly | The risks are named but there is no documented, iterative risk process with owners and review dates |
| Data governance: design choices, data origin and original purpose, preparation, assumptions, availability | Art. 10(2)(a)-(e) | Partly | The original purpose of each data source and the preparation steps are not written down |
| Examination for possible biases | Art. 10(2)(f) | Covered | - |
| Measures to detect, prevent and mitigate the biases found | Art. 10(2)(g) | Partly | The Germany over-read is found and a fix is planned, not made |
| Data relevant, representative and suited to the setting where it is used | Art. 10(3)-(4) | Partly | Country of work is left out, so the model does not fit each country's setting; version 1.1 adds it |
| Technical documentation drawn up before putting into service (Annex IV) | Art. 11; Annex IV | Partly | Annex IV asks for more: the development process, the standards applied, the monitoring plan, the declaration |
| Automatic recording of events (logs) over the system's lifetime | Art. 12 | Missing | The repository does not implement the log; a deployment must |
| Instructions for use | Art. 13 | Covered | - |
| Human oversight designed in | Art. 14 | Covered | - |
| Accuracy, robustness and cybersecurity, declared and tested | Art. 15 | Partly | Accuracy is tested out of time; robustness to data drift and the cybersecurity assessment are stated, not tested |
| Name and contact on the system or its documentation | Art. 16(b) | Partly | The contacts are placeholders |
| Quality management system | Art. 16(c); 17 | Missing | No written quality management system: strategy, procedures, responsibilities |
| Documentation kept for ten years | Art. 16(d); 18 | Missing | No retention rule for the technical and quality documentation |
| Logs kept while under the provider's control | Art. 16(e); 19 | Missing | Depends on the logging above |
| Conformity assessment by internal control, before putting into service | Art. 16(f); 43(2); Annex VI | Missing | Annex III point 4 systems follow internal control, with no notified body |
| EU declaration of conformity | Art. 16(g); 47 | Missing | - |
| CE marking, in the accompanying documentation | Art. 16(h); 48 | Missing | - |
| Registration in the EU database | Art. 16(i); 49(1) | Missing | - |
| Corrective action and information when the system does not conform | Art. 16(j); 20 | Partly | A stop rule exists; who corrects, recalls and informs is not set |
| Post-market monitoring | Art. 72 | Partly | The quarterly check is a plan in the card, not a documented monitoring system |
| Reporting serious incidents | Art. 73 | Partly | Same-day reporting inside HR is set; reporting to the market surveillance authority is not |

- **The two repositories agree.** The card states the register's class (High-risk) and role (provider and deployer), and answers all 14 questions the register would send the system's supplier if it were bought. A test fails if either side changes alone.
- **The analysis is the strong part; the paperwork is not there yet.** Instructions for use, human oversight and the examination for bias are done; logging, the quality management system, the conformity assessment, the declaration, the CE marking and the registration are not.
- **The deadline is the next change, not December 2027.** The card already plans version 1.1, adding country of work to fix the Germany over-read: a significant change that ends the Article 111(2) grace period, so the eight missing items have to be in place before it ships. Internal control applies (Art. 43(2)); no notified body is involved.
- *Duties as in Regulation (EU) 2024/1689 (Official Journal L, 12 July 2024); amendments to these articles by Regulation (EU) 2026/1744 were not re-read for this section.*

## 10. The pay review recommender under both laws

S08 proposes each person's pay rise. It is high-risk under the AI Act, and under the Pay Transparency Directive its criteria must be gender-neutral, and next year's report will show what it did. The register cannot tell which way it pushes the gaps; a simulation can. Four designs a supplier might ship were run on the payroll of [pay-transparency-readiness-kit](https://github.com/D0M3N1C0X/pay-transparency-readiness-kit), each spending the same budget, 3% of base pay (€4.26 million), and the gaps recomputed with that kit's rules. Before any rise the code gives the kit's own figures: a 17.6% hourly gap and 12 of 28 categories flagged.

| Design | Average rise, women / men | Group hourly gap after | Categories flagged after |
|---|---:|---:|---:|
| Before the review | - | 17.6% | 12 |
| Rating only | 3.0% / 3.0% | 17.5% | 14 (0 cleared, 2 new) |
| Merit matrix | 3.1% / 3.0% | 17.4% | 12 (1 cleared, 1 new) |
| Matrix with a retention boost | 3.2% / 3.0% | 17.4% | 12 (1 cleared, 1 new) |
| Matrix with an equity fund | 4.3% / 1.6% | 15.5% | 1 (12 cleared, 1 new) |

- **No merit design closes the gaps.** Rating only, the matrix and the matrix with a retention boost move the group gap by at most 0.1 points: the gap comes from which levels women and men hold, and a review inside each role cannot reach it. Rating only even adds two flags.
- **An equity fund does.** Spending €1.91 million of the budget first on the flagged categories, the lower-paid sex lifted to the other's mean, and the rest through the matrix, clears 12 of 12 flags and brings the group gap to 15.5%. That sum is the pay-transparency kit's cost ceiling: the review budget can carry it, at the price of smaller merit rises that year.
- **The retention boost is wrong for a different reason.** It barely changes the gaps (17.4%), but it pays people more because a model predicts they may leave: the use the attrition model's card rules out (V01), and a predicted wish to leave is none of the objective, gender-neutral criteria the Directive expects pay to rest on: skills, effort, responsibility, working conditions (Art. 4(4)).
- **Small categories move on their own.** DE Cat G becomes flagged under every design: it has fewer than five of one sex, so any rise to one person can move it across 5%. The recommender's output for small categories needs a human check before it is approved.
- *A simulation on the synthetic payroll, one review cycle, components unchanged; compa-ratio is base pay against the median for the role in each country. Code: src/pay_review.py.*

## 11. Who supervises, country by country

Each Member State names the authorities that enforce the AI Act (Art. 70) and can add its own rules on AI at work (Art. 2(11)). Read at the official source where this environment could reach it, on 2 December 2026:

| Country | Who supervises HR's AI systems | National act | In force | For an HR employer | Status |
|---|---|---|---|---|---|
| Italy | ACN (Agenzia per la cybersicurezza nazionale): market surveillance and single point of contact; AgID: notifying authority; Banca d'Italia, CONSOB and IVASS keep market surveillance for finance (Art. 74(6)) | Law no. 132/2025 on artificial intelligence (GU no. 223 of 25 September 2025) | 10 October 2025 | The employer informs the worker of the use of AI as art. 1-bis of D.lgs. 152/1997 provides (art. 11(2)), in a structured, machine-readable form, to unions too (art. 11(6)); not for systems protected by trade secret (art. 11(8)). An observatory on AI at work sits at the Ministry of Labour (art. 12). D.lgs. 179/2026, in force 23 October 2026, reserves the final decisions on the employment relationship to a person (art. 41), puts AI in the health and safety risk assessment (art. 42) and sets the fines (art. 23) | Verified · original text; the update Normattiva records on 26 June 2026 not read; D.lgs. 179/2026 in a reproduced print |
| Poland | Komisja Rozwoju i Bezpieczeństwa Sztucznej Inteligencji: market surveillance authority and single point of contact (art. 5) | Ustawa o systemach sztucznej inteligencji, Dz.U. 2026 poz. 1003 (27 July 2026) | 14 days after publication; the supervision chapters three months after publication (art. 127) | Complaints about an AI system go to the Commission (art. 59); no employment-specific duty beyond the AI Act and the Labour Code's monitoring notice | Verified |
| Germany | Bundesnetzagentur, the general market surveillance authority (§ 2(1)); an independent chamber inside it for Annex III points 1 (in part), 6, 7 and 8 (§ 2(5)), not for employment | KI-Marktüberwachungs- und Innovationsförderungs-Gesetz, BGBl. 2026 I Nr. 223 (28 July 2026) | The day after promulgation (29 July 2026) | Employment systems fall to the Bundesnetzagentur; a central complaints office (§ 8). Co-determination stays in the BetrVG, untouched | Verified |
| Spain | AESIA (Agencia Española de Supervisión de la Inteligencia Artificial), set up to be the national supervisory authority | No act designating market surveillance authorities. The governance bill (Proyecto de Ley Orgánica, approved by the government 26 May 2026) lapsed when the Cortes were dissolved on 5 October 2026 (Real Decreto 806/2026; elections 29 November 2026) | AESIA statute in force since 3 September 2023 | Algorithmic transparency to the works council stays in the Estatuto de los Trabajadores art. 64.4.d, already in the register | Verified (AESIA statute) · designation act not found |
| Ireland | Workplace Relations Commission for Annex III point 4 (employment) and for the Art. 5(1)(f) ban outside education; the AI Office of Ireland (Oifig IS na hÉireann) is the contact point on the Commission's list | European Union (Artificial Intelligence) (Designation) Regulations 2025, amended 31 July 2026 | S.I. 405/2026 given 31 July 2026 | An employer's HR AI systems are supervised by the body that already hears its employment complaints | Verified |
| Netherlands | Not yet designated: the Commission lists the RDI (Rijksinspectie Digitale Infrastructuur) as single point of contact, designation pending; the draft Uitvoeringswet AI-verordening names ten market surveillance authorities, the AP and the RDI coordinating | Draft Uitvoeringswet AI-verordening (consultation 20 April to 1 June 2026); bill expected in the Tweede Kamer in 2027 | Not in force | Works council consent under WOR art. 27 already applies (register) | Secondary · draft; Commission list read |
| France | Not yet designated: the Commission lists the DGCCRF as single point of contact, designation pending; the government's plan gives the CNIL most Annex III high-risk uses | No national AI act | Not in force | Informing and consulting the CSE before introducing new technologies (Code du travail L2312-8) already applies (register) | Secondary · Commission list read |
| Austria | Not designated: the Commission lists no authority for Austria; the RTR's KI-Servicestelle advises but does not supervise | No implementing act or government bill found | Not in force | Works council agreement on control systems affecting human dignity (ArbVG § 96) already applies (register) | Secondary · Commission list read |
| Belgium | Not designated: the Commission lists no authority for Belgium; the federal coalition agreement of 31 January 2025 plans the BIPT as lead market surveillance authority | No implementing act; a preliminary draft at the FPS Economy (secondary sources) | Not in force | Collective agreement no. 39 on informing and consulting about new technologies already applies (register) | Secondary · Commission list read |

- **4 of 9 countries are verified in the original text.** Ireland gives HR systems to the body that already hears employment complaints, the Workplace Relations Commission, which also enforces the ban on emotion recognition at work; Germany and Poland put them under one general authority; Italy gives market surveillance to ACN and adds a duty of its own: the employer tells the worker that AI is used (Law 132/2025, art. 11). Its decree of 7 October 2026 (D.lgs. 179/2026) adds three more, all in the register: a person takes the final decisions on the employment relationship (art. 41), the health and safety risk assessment covers AI that affects how work is done (art. 42), and fines for breaking the AI Act's employer duties reach €15 million or 3% of turnover, €1 million or 0.5% for the explanation and the fundamental rights assessment (art. 23).
- **France, the Netherlands, Austria and Belgium have designated no one yet,** and Spain only its agency's statute: its governance bill lapsed when the Cortes were dissolved in October 2026. The Commission's list shows France, the Netherlands and Spain with a contact point still pending, Austria and Belgium with none. The register's rules on telling the workers do not depend on who supervises the AI Act.

## 12. When the grace period ends

All seven high-risk systems were on the market before 2 December 2027, so the high-risk rules reach each one only with its first significant design change from that date (Art. 111(2), as replaced by Reg. 2026/1744). Recital 177 makes a significant change "equivalent in substance" to a substantial modification: a change not foreseen in the initial conformity assessment that affects compliance with the requirements or modifies the intended purpose (Art. 3(23)). A new software architecture is the Regulation's own example (recital 128); retraining within what the provider pre-determined is not one (Art. 43(4)). The same change can make the employer the provider (Art. 25(1)(b)-(c)). Read against the 11 changes in the release plan for 2027-2028:

| Change | System | Planned | By | Under the high-risk rules? | From | Employer becomes provider |
|---|---|---|---|---|---|---|
| C01: The supplier replaces its ranking model with a new architecture in its June release | S01 CV screening and ranking | 15 June 2027 | Supplier | No: made before 2 December 2027, the grace period continues | - | No |
| C02: Quarterly retraining on fresh data within the change plan the supplier documented | S01 CV screening and ranking | 1 March 2028 | Supplier | No: the grace period continues | - | No |
| C03: The job board adds lookalike audiences built from data it did not use before | S02 targeted job advertising | 15 January 2028 | Supplier | Likely: assess before release | 15 January 2028 | No |
| C04: Customer service performance analytics rolled out to the Kraków team unchanged | S05 customer service performance analytics | 1 September 2027 | Employer | No: the grace period continues | - | No |
| C05: The supplier offers sentiment scoring of agents' voices on calls | S05 customer service performance analytics | 1 May 2028 | Supplier | Prohibited from day one | 1 May 2028 | No |
| C06: The employer changes shift-rule thresholds within the supplier's instructions for use | S06 shift scheduling optimiser | 1 February 2028 | Employer | No: the grace period continues | - | No |
| C07: Version 1.1 of the attrition model adds country of work to fix the Germany over-read | S07 attrition-risk model | 10 January 2028 | Employer | Likely: assess before release | 10 January 2028 | Already |
| C08: Bug fixes and a new interface in the pay review tool | S08 pay review recommender | 20 November 2027 | Supplier | No: the grace period continues | - | No |
| C09: HR starts using the pay review scores to shortlist people for promotion | S08 pay review recommender | 1 April 2028 | Employer | Yes | 1 April 2028 | Yes |
| C10: HR fine-tunes the supplier's matching model on its own career data | S12 internal mobility matching | 1 June 2028 | Employer | Yes | 1 June 2028 | Yes |
| C11: Learning recommendations repurposed to rank employees for promotion | S10 learning recommendations | 1 September 2028 | Employer | Yes | 1 September 2028 | Yes |

- **Five of the 11 planned changes bring a system under the high-risk rules,** the first on 10 January 2028 (C07, attrition-risk model); 2 of them depend on whether new input data affect compliance, which the provider has to show before release, not after.
- **In 3 the employer itself becomes the provider,** because HR makes the change: a new purpose for the pay review scores, a supplier's model retrained on its own data, a learning tool put to promotion decisions. Each brings the provider's file of section 9: quality management, technical documentation, conformity assessment, registration (Art. 16). None of them is a procurement decision, so procurement will not catch them.
- **Timing decides, not substance.** C01, a new architecture for the CV screening and ranking, ships on 15 June 2027: before the date, so the grace period continues. The same release six months later would end it. A supplier's roadmap is a compliance document.
- **One change is banned outright,** whatever the timetable: sentiment scoring of agents' voices is emotion recognition at work (Art. 5(1)(f)). Turn the feature off before it reaches the tenant.
- **Configuration, maintenance and roll-outs do not end the grace period,** but a roll-out to a new country brings that country's rules on telling the workers (section 3).
- *The release plan is invented; the readings are in `src/change_control.py` with their basis, and `reports/change_control.csv` has every row. A legacy system has no initial conformity assessment, so "foreseen" is read against the provider's documented change plan: an interpretation.*

## 13. The next 90 days

1. **Stop the video interview analysis pilot** in Barcelona, delete the scores, and tell the supplier and the candidates assessed.
2. **Decide the attrition-risk model's future**: keep it and build the provider's file, buy a supplier's equivalent, or narrow it to a team-level view that profiles no one; if it stays, the missing items of its provider's file come before version 1.1 (section 9).
3. **Open the works council agenda in Munich** with the information and co-determination items, and send the Spanish works council the parameters of the systems that affect work.
4. **Send the Italian notices** for the fully automated systems and settle the agreement for the monitoring tool; name the person who takes the final decision for each system that decides about people in Milan, and add the systems that affect work to the health and safety risk assessment; give the Polish notice two weeks before any new monitoring.
5. **Put AI literacy on record**: run the 28 module-system pairs of the literacy plan and keep who took which, when, with what material.
6. **Send the supplier questionnaire**: 94 questions, starting with the instructions for use and the information the data protection impact assessments need; name an overseer per high-risk system.
7. **Complete the draft fundamental rights assessments** with the DPO, cross-referring to the DPIAs.
8. **Put a change gate in the release process**: every supplier release note and every HR change to a high-risk system read against Art. 3(23) and 25(1) before it goes live (section 12).

## 14. Method, sources and limits

- **Two engines, one answer.** Every class, role and obligation is computed in Python and again by live formulas in [the register workbook](../deliverables/ai_act_hr_register.xlsx); its Reconciliation sheet checks each pair, and CI recalculates the workbook with LibreOffice.
- **Law read in the original.** The AI Act and the Digital Omnibus in the Official Journal; the Italian, German and Spanish rules on the official legal databases; the Dutch and Austrian ones through their governments' open-data services, the French on the Ministry of Labour's official code, the Irish in the Irish Statute Book and the Belgian agreements on the National Labour Council's site; the Polish ones through secondary sources. Each statement has its status in [docs/verification.md](../docs/verification.md).
- **Limits.** Invented systems and answers; the classification follows the text of the Regulation, and Commission guidelines, harmonised standards or national practice can move boundary cases. Not legal advice.

