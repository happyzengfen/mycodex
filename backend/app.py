from __future__ import annotations

import uuid
from datetime import datetime
from pathlib import Path
from typing import Any, Dict

from flask import Flask, jsonify, request
from flask_cors import CORS

from storage import load_events, save_events


DATA_PATH = Path(__file__).resolve().parent / "data" / "events.json"


app = Flask(__name__)
CORS(app)


def _validate_event_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    required_fields = ["title", "location", "start_time", "end_time", "description"]
    missing = [field for field in required_fields if field not in payload]
    if missing:
        raise ValueError(f"Missing required field(s): {', '.join(missing)}")

    try:
        start = datetime.fromisoformat(payload["start_time"])
        end = datetime.fromisoformat(payload["end_time"])
    except ValueError as exc:
        raise ValueError("`start_time` and `end_time` must follow ISO 8601 format") from exc

    if end <= start:
        raise ValueError("`end_time` must be later than `start_time`")

    event: Dict[str, Any] = {
        "id": payload.get("id", uuid.uuid4().hex),
        "title": payload["title"],
        "location": payload["location"],
        "start_time": start.isoformat(),
        "end_time": end.isoformat(),
        "description": payload["description"],
        "tags": payload.get("tags", []),
        "capacity": payload.get("capacity"),
        "registrations": payload.get("registrations", []),
    }
    return event


@app.route("/api/events", methods=["GET"])
def list_events() -> Any:
    events = load_events(DATA_PATH)
    tag = request.args.get("tag")
    if tag:
        events = [event for event in events if tag in event.get("tags", [])]
    return jsonify(events)


@app.route("/api/events", methods=["POST"])
def create_event() -> Any:
    try:
        payload = request.get_json(force=True)
    except Exception as exc:  # pragma: no cover - defensive
        return jsonify({"error": "Invalid JSON payload", "details": str(exc)}), 400

    try:
        event = _validate_event_payload(payload)
    except ValueError as exc:
        return jsonify({"error": str(exc)}), 400

    events = load_events(DATA_PATH)
    events.append(event)
    save_events(DATA_PATH, events)

    return jsonify(event), 201


@app.route("/api/events/<event_id>", methods=["GET"])
def get_event(event_id: str) -> Any:
    events = load_events(DATA_PATH)
    for event in events:
        if event["id"] == event_id:
            return jsonify(event)
    return jsonify({"error": "Event not found"}), 404


@app.route("/api/events/<event_id>/registrations", methods=["POST"])
def register(event_id: str) -> Any:
    try:
        payload = request.get_json(force=True)
    except Exception as exc:  # pragma: no cover - defensive
        return jsonify({"error": "Invalid JSON payload", "details": str(exc)}), 400

    name = payload.get("name")
    contact = payload.get("contact")
    if not name or not contact:
        return jsonify({"error": "`name` and `contact` are required"}), 400

    events = load_events(DATA_PATH)

    for event in events:
        if event["id"] == event_id:
            if event.get("capacity") and len(event.get("registrations", [])) >= event["capacity"]:
                return jsonify({"error": "Event is at full capacity"}), 409

            registration = {
                "id": uuid.uuid4().hex,
                "name": name,
                "contact": contact,
                "created_at": datetime.utcnow().isoformat() + "Z",
            }
            event.setdefault("registrations", []).append(registration)
            save_events(DATA_PATH, events)
            return jsonify(registration), 201

    return jsonify({"error": "Event not found"}), 404


if __name__ == "__main__":
    DATA_PATH.parent.mkdir(parents=True, exist_ok=True)
    save_events(DATA_PATH, load_events(DATA_PATH))
    app.run(debug=True)
