"""
When the grace period ends: the changes planned for each AI system, read against the AI Act.

All the register's high-risk systems were on the market before 2 December 2027, so they fall under Chapter III only
"if, as from that date, those systems are subject to significant changes in their designs" (Art. 111(2) as replaced
by Reg. 2026/1744). Recital 177 says a significant change is "equivalent in substance" to a substantial modification:
a change not foreseen in the initial conformity assessment that affects compliance with Chapter III Section 2 or
modifies the intended purpose (Art. 3(23)). A change of operating system or software architecture is the Regulation's
own example (recital 128); changes a continuously learning system makes within what the provider pre-determined are
not one (Art. 43(4)).

The same change can also change who the provider is. An employer that makes a substantial modification to a
high-risk system, or changes the purpose of a system that was not high-risk so that it becomes high-risk, is its
provider (Art. 25(1)(b)-(c)), with the duties of Article 16.

So the question for each change in the release plan is threefold: does it end the grace period, from when, and does
the employer become the provider? CHANGE_TYPES holds the reading for each kind of change, with how certain it is. A
legacy system has no initial conformity assessment, so "foreseen in it" is read as foreseen in the provider's
documented change plan: an interpretation, named as such.
"""
from dataclasses import dataclass

import pandas as pd

import register
from config import D_ANNEX_III, DATA, HIGH_RISK

YES, NO, JUDGEMENT = "Yes", "No", "Judgement"


@dataclass(frozen=True)
class Reading:
    label: str
    significant: str         # Yes / No / Judgement
    makes_provider: bool     # the employer becomes the provider if it makes the change (Art. 25(1))
    prohibited: bool
    basis: str


CHANGE_TYPES = {
    "architecture": Reading("New model or software architecture", YES, True, False,
                            "Recital 128's own example; Art. 3(23)"),
    "new_inputs": Reading("New input data or features", JUDGEMENT, True, False,
                          "Art. 3(23): significant if it affects compliance with Section 2, data governance (Art. 10) "
                          "first; assume it does until the provider shows otherwise"),
    "predetermined_update": Reading("Retraining within the documented change plan", NO, False, False,
                                    "Art. 43(4), recital 128; for a legacy system, read against the provider's change "
                                    "plan (interpretation)"),
    "maintenance": Reading("Bug fixes, security patches, interface", NO, False, False,
                           "Art. 3(23): compliance and purpose unaffected"),
    "configuration": Reading("Configuration within the instructions for use", NO, False, False,
                             "Use in accordance with the instructions (Art. 26(1)) is not a modification"),
    "rollout": Reading("Same system to new countries or teams", NO, False, False,
                       "Not a design change; national rules on telling the workers apply in the new country"),
    "new_purpose": Reading("A new purpose for a high-risk system", YES, True, False,
                           "Art. 3(23): 'results in a modification to the intended purpose'; recital 177; "
                           "Art. 25(1)(b)"),
    "employer_retrain": Reading("The employer retrains a supplier's model on its own data", YES, True, False,
                                "Art. 3(23) and 25(1)(b): not foreseen by the provider, affects accuracy and "
                                "data governance"),
    "repurpose_to_high_risk": Reading("A system that was not high-risk put to an Annex III use", YES, True, False,
                                      "Art. 25(1)(c): the system becomes high-risk and the employer its provider"),
    "emotion_feature": Reading("Emotion recognition added", YES, False, True,
                               "Art. 5(1)(f): prohibited at work since 2 February 2025, whatever the timetable"),
}


def load() -> pd.DataFrame:
    c = pd.read_csv(DATA / "change_log.csv", keep_default_na=False)
    unknown = set(c["change_type"]) - set(CHANGE_TYPES)
    if unknown:
        raise ValueError(f"unknown change types: {sorted(unknown)}")
    c["planned"] = pd.to_datetime(c["planned"]).dt.date
    return c


def read(change_type: str, made_by: str, planned, cls: str, in_house: bool, legacy: bool = True) -> tuple:
    """One change to one system: does it bring the system under the high-risk rules, from when, and does the employer
    become its provider? web/engine.js mirrors it line by line. legacy: the type and model was on the market before
    2 December 2027, so the grace period of Art. 111(2) covers the system until the change."""
    t = CHANGE_TYPES[change_type]
    sig = t.significant != NO
    becomes_high = change_type == "repurpose_to_high_risk"
    if t.prohibited:
        outcome, start = "Prohibited from day one", planned
    elif cls != HIGH_RISK and not becomes_high:
        outcome, start = "No: the system is not high-risk", None
    elif not legacy and not becomes_high:
        outcome, start = "Already: the rules apply from 2 December 2027", D_ANNEX_III
    elif not sig:
        outcome, start = "No: the grace period continues", None
    elif planned < D_ANNEX_III and not becomes_high:
        outcome, start = "No: made before 2 December 2027, the grace period continues", None
    else:
        outcome = "Yes" if t.significant == YES else "Likely: assess before release"
        start = max(planned, D_ANNEX_III)
    # a new system changed before the date has no grace period to end, and the change makes the employer its provider
    # all the same (Art. 25(1)(b)); one that is not high-risk has no provider's duties to pass on
    provider = ("Already" if in_house else
                "Yes" if t.makes_provider and made_by == "Employer" and start is not None else "No")
    return outcome, start, provider


def assess(c: pd.DataFrame | None = None, r: pd.DataFrame | None = None) -> pd.DataFrame:
    """One row per planned change: the reading, whether it brings the system under the high-risk rules and from
    when, whether the employer becomes its provider, and how many deployer obligations arrive with it."""
    c = load() if c is None else c
    r = register.build() if r is None else r
    reg = r.set_index("system_id")
    obligations = [k for k in r.columns if k.startswith("O")]
    rows = []
    for x in c.itertuples():
        t = CHANGE_TYPES[x.change_type]
        cls = reg.loc[x.system_id, "class"]
        in_house = reg.loc[x.system_id, "role"] == "Provider and deployer"
        outcome, start, provider = read(x.change_type, x.made_by, x.planned, cls, in_house)
        duties = int((reg.loc[x.system_id, obligations] == register.YES).sum()) if cls == HIGH_RISK else 0
        rows.append({"change_id": x.change_id, "system_id": x.system_id, "system": reg.loc[x.system_id, "system"],
                     "class_now": cls, "planned": x.planned, "made_by": x.made_by, "change": x.description,
                     "reading": t.label, "significant": t.significant, "under_rules": outcome,
                     "from": start, "employer_provider": provider, "basis": t.basis,
                     "deployer_duties_now": duties})
    return pd.DataFrame(rows)


def summary(a: pd.DataFrame) -> dict:
    pulled = a[a["under_rules"].isin(["Yes", "Likely: assess before release"])]
    return {"changes": len(a), "pulled": len(pulled), "pulled_systems": sorted(set(pulled["system_id"])),
            "likely": int((a["under_rules"] == "Likely: assess before release").sum()),
            "become_provider": int((a["employer_provider"] == "Yes").sum()),
            "prohibited": int((a["under_rules"] == "Prohibited from day one").sum()),
            "before_date": int(a["under_rules"].str.startswith("No: made before").sum()),
            "first": min(pulled["from"]) if len(pulled) else None,
            "high_risk_now": int((a.drop_duplicates("system_id")["class_now"] == HIGH_RISK).sum())}


def write_csv(a: pd.DataFrame, path) -> None:
    a.to_csv(path, index=False)

