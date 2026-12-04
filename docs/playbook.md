# Playbook: running the AI Act in HR, year round

For the HR director, the employee relations lead, the DPO and the HR systems owner who carry the AI Act after the
first register. The [report](../reports/ai_act_readiness.md) gives this employer's answer; this is the routine that
keeps it true. Rules are in [method.md](method.md), every legal statement's source and status in
[verification.md](verification.md), the forms in [templates/](../templates/), the notices to workers in
[worker-information.md](worker-information.md).

## The calendar

| When | Step | Owner | Output |
|---|---|---|---|
| Now | Stop any emotion recognition at work; it has been prohibited since 2 February 2025 | HR director | System off, scores deleted, supplier and people told |
| Now | National notices and co-determination for systems already in use: they do not wait for the AI Act | Employee relations | Works council agenda (DE, AT), union notices (IT), parameters to the works council (ES), notices (PL, FR, NL, IE, BE) |
| Now, then yearly | AI literacy measures recorded per person and system (Art. 4) | L&D | Attendance, material, dates |
| Quarter 1 | Register refreshed: every system, its answers and its class; new tools caught through procurement and IT | HR systems owner | Register signed off by legal and the DPO |
| Quarter 1 | Supplier questionnaire for every bought system; instructions for use on file | Procurement, system owners | Answers filed; gaps chased |
| Every release | [Change assessment](../templates/en/change-assessment.md) before go-live | System owner, legal | Go, go later, or refuse; register row updated |
| Before 2 December 2027 | For each high-risk system: [overseers assigned](../templates/en/human-oversight-assignment.md), logs kept six months, monitoring running, workers informed (Art. 26) | System owners, HR | Evidence per duty |
| Monthly | [Monitoring checks](../templates/en/ai-incident-log.md): overrides, outcomes by group, complaints | Overseers | Log; any risk escalated the same day |
| On request | [Explanation](../templates/en/explanation-request.md) of an AI-assisted decision (Art. 86; GDPR Art. 22) | HR, DPO | Reply within a month |
| Yearly | Fundamental rights and data protection assessments reviewed; national authorities and laws rechecked | DPO, legal | Updated assessments; register dates |

## Reading the results

| Result | What it means | Do |
|---|---|---|
| A system is "Prohibited" | Emotion recognition at work, outside medical or safety reasons | Stop it now; fines reach €35 million or 7% of turnover |
| A system is high-risk and was on the market before December 2027 | The grace period runs until its first significant design change from that date | Gate every release; do not plan on "never" |
| The employer is "Provider and deployer" | HR built the system, or changed one enough to own it | The provider's file: quality management, documentation, conformity assessment, registration |
| "Not high-risk (Art. 6(3))" | A narrow or preparatory task that profiles no one | Document the assessment before use (Art. 6(4)); profiling ends the derogation |
| A national rule is triggered | Worker information or co-determination applies today | Act now: the AI Act's timetable does not delay it |
| A planned change reads "Likely: assess before release" | New input data may affect compliance | The supplier shows otherwise in writing, or treat it as significant |

## Questions the board will ask

| Question | The answer the kit supports |
|---|---|
| "Are we compliant?" | One system must stop now; national notices are owed now; the high-risk duties apply from December 2027, or from the first significant change after it. |
| "When is our deadline?" | For each high-risk system, the first significant change from 2 December 2027; the release plan says when (report section 12). |
| "Can we become a provider without building anything?" | Yes: by retraining a supplier's model, or putting a system to a new high-risk use (Art. 25(1)). |
| "Who supervises us?" | It differs by country, and several have not designated anyone yet (report section 11). |
| "What does the works council need to see?" | The notice country by country, in worker-information.md. In Germany its agreement is needed before use. |
| "What if the Commission's guidelines change the answer?" | Boundary cases are named as such; the register is rerun when the final classification guidelines are adopted. |

## Pitfalls

1. **Waiting for December 2027.** National notices, the ban on emotion recognition and AI literacy apply now.
2. **Treating the grace period as permanent.** Cloud HR software changes several times a year.
3. **Becoming a provider by accident.** Fine-tuning on own data or reusing scores for promotions are HR decisions, not procurement ones.
4. **Asking the supplier for "AI Act compliance".** Ask the specific questions; the provider's duties and the deployer's are different.
5. **Oversight on paper.** An overseer without time, training or authority to override is not oversight (Art. 26(2)).
6. **Logs held only by the supplier.** Keep those under your control for at least six months (Art. 26(6)), and agree access to the rest.
7. **Sentiment from text treated like emotion recognition, or the reverse.** The ban covers emotions inferred from biometric data, not written text.
8. **One notice for all countries.** Content can be shared; who is told, when and with what consent differs.

## Adapting it to your organisation

- **Your systems.** The [browser tool](https://d0m3n1c0x.github.io/ai-act-hr-readiness-kit/tool/) classifies a client's
  own systems in the page, without uploading the file.
- **Your releases.** Replace `data/change_log.csv` with the suppliers' roadmaps and HR's own plans; the readings are in
  `CHANGE_TYPES` in `src/change_control.py`.
- **Without code.** The register workbook recomputes every class, obligation and notice from the answers.
