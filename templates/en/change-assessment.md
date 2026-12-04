# Change assessment for a high-risk AI system

Filled in for every supplier release and every change HR makes to a system the register classes as high-risk (or
plans to put to a high-risk use), **before it goes live**. It answers the three questions of report section 12:
does the change end the grace period, from when, and does the employer become the provider?

**System:** ______________ (register ID ____)  **Change:** ______________  **Planned live date:** __________
**Made by:** Supplier / Employer (team: ______)  **Release note or ticket:** ______________

## 1. What changes

| Question | Answer | Evidence |
|---|---|---|
| Model or software architecture replaced? | Yes / No | |
| New input data or features? Which? | Yes / No | |
| Retraining? Within the supplier's documented change plan? | Yes, within / Yes, outside / No | Change plan reference: |
| Intended purpose changed: a new decision, new people, a new use of the output? | Yes / No | |
| Only configuration within the instructions for use? | Yes / No | Section of the instructions: |
| Only bug fixes, security patches, interface? | Yes / No | |
| Any inference of emotions from voice, face, gestures or typing? | Yes / No | |

## 2. Reading

| Test | Result |
|---|---|
| Emotion recognition at work (Art. 5(1)(f)) | Prohibited: stop here and refuse the feature / Not concerned |
| Substantial modification: not foreseen, and affects compliance with Section 2 or the intended purpose (Art. 3(23); recital 177) | Yes / No / Unclear (ask the supplier, section 3) |
| Live on or after 2 December 2027 (Art. 111(2))? | Yes: the high-risk rules apply from the live date / No: the grace period continues |
| Does the employer become the provider (Art. 25(1)(b)-(c))? | Yes: the provider's file is needed before go-live / No |

## 3. If unclear: ask the supplier in writing

- Is this change foreseen in your documented change plan? Send the reference.
- Does it affect accuracy, robustness, data governance, logging or human oversight as documented?
- Do you, as provider, treat it as a substantial modification? If not, why not?
- Updated instructions for use, if anything the deployer does changes.

## 4. Consequences and decision

- [ ] Workers and their representatives to be told again (national rules; the change may alter the information given)
- [ ] DPIA and fundamental rights impact assessment reviewed
- [ ] Human overseers briefed on what changed
- [ ] Register row updated (class, role, timing)

| Decision | Name, role | Date |
|---|---|---|
| Go live / go live after: ______ / do not make this change | | |
