"""Exercise semantics do not depend on generating a cohort or uploading data."""
import json
from pathlib import Path

SITE = Path(__file__).resolve().parents[1] / "site"
CASE = json.loads((SITE / "public/exercises/syn-01.json").read_text())


def test_limited_acceptance_precedes_reconciliation_and_actual_contact():
    assert CASE["synthetic"] is True
    assert CASE["exercise_id"] == "SYN-01"
    events = CASE["events"]
    assert [e["id"] for e in events] == ["sent", "attempt", "scope", "paper", "recovery", "contact"]
    assert [e["time"] for e in events] == sorted({e["time"] for e in events})
    assert events[0]["consultation"] == "pending"
    assert events[2]["coverage_state"] == "P" and events[2]["evidence"] == "Acceptance A2"
    assert events[3]["record"] == "paper" and events[4]["record"] == "reconciled"
    assert all(e["communication"] != "confirmed" for e in events[:-1])
    assert events[-1]["communication"] == "confirmed"
    assert {e["domain"]: e["coverage_state"] for e in CASE["remaining"]} == {
        "Follow-up": "U", "Staffing": "G", "Community support": "U",
    }


def test_page_reuses_download_without_a_patient_input_or_remote_submission():
    component = (SITE / "components/landing/handoff.tsx").read_text()
    assert 'id="handoff"' in component and "example.events.map" in component
    assert "/public/exercises/syn-01.json" in component
    assert 'href="/exercises/syn-01.json" download' in component
    assert all(tag not in component for tag in ("<input", "<form", "fetch(", "localStorage"))
    assert "<Handoff />" in (SITE / "app/page.tsx").read_text()
