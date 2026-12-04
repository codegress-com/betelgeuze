from __future__ import annotations


import json
import re
from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4

from .project import headings, write_json

FEEDBACK_ID = re.compile(r"(?:note-[0-9a-f]{12}|pb-[a-z0-9]{15})")
DECISIONS = ("applied", "deferred", "declined")


def _field(value: object, maximum: int, label: str) -> str:
    if not isinstance(value, str) or not value.strip() or len(value) > maximum or "\x00" in value:
        raise ValueError(f"Provide {label} of 1–{maximum} characters.")
    return value.strip()


def _record(record_id: str, message: object, route: object, revision: object) -> dict:
    route = _field(route, 200, "a route")
    if not re.fullmatch(r"/(?!/)[^\s\\]*", route):
        raise ValueError("Provide a relative route beginning with a single slash.")
    return {
        "id": record_id,
        "message": _field(message, 2000, "a message"),
        "route": route,
        "revision": _field(revision, 80, "a revision"),
        "status": "open",
        "received_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
    }


def _path(project: Path, record_id: str) -> Path:
    if not FEEDBACK_ID.fullmatch(record_id):
        raise ValueError("Use a feedback ID shown by betelgeuze feedback list.")
    return project / ".betelgeuze/feedback" / f"{record_id}.json"


def add_feedback(project: Path, message: str, route: str, revision: str) -> str:
    record = _record(f"note-{uuid4().hex[:12]}", message, route, revision)
    if not write_json(_path(project, record["id"]), record, replace=False):
        raise ValueError("A feedback ID collision occurred. Retry the command.")
    return record["id"]


def import_feedback(project: Path, source: Path) -> tuple[int, int]:
    document = json.loads(source.read_text(encoding="utf-8"))
    if not isinstance(document, dict) or document.get("schema") != 1 or not isinstance(document.get("items"), list):
        raise ValueError("Use a version 1 JSON export from the preview.")
    records = []
    for item in document["items"]:
        if not isinstance(item, dict):
            raise ValueError("Each feedback entry must be an object.")
        record_id = f"pb-{item.get('id', '')}"
        _path(project, record_id)
        records.append(_record(record_id, item.get("message"), item.get("route"), item.get("revision")))
    imported = sum(write_json(_path(project, record["id"]), record, replace=False) for record in records)
    return imported, len(records) - imported


def list_feedback(project: Path) -> list[dict]:
    return [json.loads(path.read_text(encoding="utf-8"))
            for path in sorted((project / ".betelgeuze/feedback").glob("*.json"))]


def resolve_feedback(project: Path, record_id: str, decision: str, reason: str, reference: str | None) -> None:
    path = _path(project, record_id)
    if not path.is_file():
        raise ValueError(f"Feedback {record_id} does not exist.")
    record = json.loads(path.read_text(encoding="utf-8"))
    if decision == "applied":
        fdd = (project / "docs/FDD.md").read_text(encoding="utf-8")
        if not reference or not reference.startswith("FR-") or reference not in headings(fdd):
            raise ValueError("Applied feedback needs --reference with a defined FDD functional requirement ID.")
    elif reference:
        raise ValueError("Use --reference for applied feedback.")
    record.update(status=decision, reason=_field(reason, 2000, "a decision reason"))
    record.pop("reference", None)
    if reference:
        record["reference"] = reference
    write_json(path, record)
