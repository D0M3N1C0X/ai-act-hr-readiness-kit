"""The change gate: each planned change read against Art. 3(23), 25(1), 43(4), 111(2) and 5(1)(f)."""
from datetime import date

import pandas as pd
import pytest

import change_control as K
from config import D_ANNEX_III, HIGH_RISK, REPORTS


def one(change_type, planned, made_by="Supplier", system="S01"):
    c = pd.DataFrame([{"change_id": "X", "system_id": system, "planned": planned, "made_by": made_by,
                       "change_type": change_type, "description": "test"}])
    return K.assess(c).iloc[0]


def test_every_type_has_a_reading_and_a_basis():
    for t in K.CHANGE_TYPES.values():
        assert t.significant in (K.YES, K.NO, K.JUDGEMENT) and t.basis


def test_a_significant_change_ends_the_grace_period_only_from_the_date():
    before = one("architecture", date(2027, 12, 1))
    on = one("architecture", D_ANNEX_III)
    assert before["from"] is None and before["under_rules"].startswith("No: made before")
    assert on["from"] == D_ANNEX_III and on["under_rules"] == "Yes"


def test_routine_changes_never_end_it():
    for t in ("maintenance", "configuration", "rollout", "predetermined_update"):
        assert one(t, date(2028, 6, 1))["from"] is None


def test_who_makes_the_change_decides_the_provider():
    assert one("employer_retrain", date(2028, 6, 1), "Employer", "S12")["employer_provider"] == "Yes"
    assert one("architecture", date(2028, 6, 1), "Supplier")["employer_provider"] == "No"
    assert one("new_inputs", date(2028, 6, 1), "Employer", "S07")["employer_provider"] == "Already"


def test_emotion_recognition_is_prohibited_whatever_the_date():
    assert one("emotion_feature", date(2026, 12, 3))["under_rules"] == "Prohibited from day one"


def test_unknown_change_types_are_refused(tmp_path, monkeypatch):
    f = tmp_path / "change_log.csv"
    f.write_text("change_id,system_id,planned,made_by,change_type,description\nX,S01,2028-01-01,Supplier,magic,x\n")
    monkeypatch.setattr(K, "DATA", tmp_path)
    with pytest.raises(ValueError):
        K.load()


def test_the_report_and_csv_carry_the_plan():
    a = K.assess()
    s = K.summary(a)
    csv = pd.read_csv(REPORTS / "change_control.csv")
    assert len(csv) == s["changes"] == len(K.load())
    md = (REPORTS / "ai_act_readiness.md").read_text(encoding="utf-8")
    assert f"Of {s['changes']} changes planned for 2027-2028, {s['pulled']} bring a system" in md


@pytest.mark.parametrize("args,outcome,provider", [
    (("architecture", "Supplier", date(2028, 6, 1), "Minimal risk", False), "No: the system is not high-risk", "No"),
    (("architecture", "Supplier", date(2028, 6, 1), HIGH_RISK, False, False), "Already: the rules apply", "No"),
    (("employer_retrain", "Employer", date(2028, 6, 1), HIGH_RISK, False, False), "Already: the rules apply", "Yes"),
    (("repurpose_to_high_risk", "Employer", date(2028, 6, 1), "Minimal risk", False), "Yes", "Yes")])
def test_systems_with_no_grace_period_to_end(args, outcome, provider):
    got = K.read(*args)
    assert got[0].startswith(outcome) and got[2] == provider
