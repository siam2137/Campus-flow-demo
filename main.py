"""Lightweight CampusFlow presentation demo."""

from datetime import date, timedelta
import os

from flask import Flask, jsonify, render_template

app = Flask(__name__)


@app.get("/")
def home():
    today = date.today()
    courses = [
        {"code": "CSE3292", "name": "Software Engineering", "tasks": 8, "done": 5, "tone": "violet"},
        {"code": "CSE2101", "name": "Data Structures", "tasks": 10, "done": 6, "tone": "blue"},
        {"code": "MAT1205", "name": "Linear Algebra", "tasks": 6, "done": 3, "tone": "orange"},
    ]
    deadlines = [
        {"course": "CSE3292", "title": "Use case diagram submission", "kind": "Assignment", "date": today + timedelta(days=1), "tone": "violet"},
        {"course": "CSE2101", "title": "Stack and queue quiz", "kind": "Quiz", "date": today + timedelta(days=2), "tone": "blue"},
        {"course": "MAT1205", "title": "Matrix exercises", "kind": "Practice", "date": today + timedelta(days=5), "tone": "orange"},
    ]
    groups = [
        {"course": "CSE3292", "topic": "UML diagram practice", "when": "Today · 4:30 PM", "members": "3 / 5"},
        {"course": "CSE2101", "topic": "Linked list problem solving", "when": "Tomorrow · 11:00 AM", "members": "2 / 4"},
    ]
    tasks = [
        {"id": "task-1", "text": "Revise SDLC models", "course": "CSE3292", "done": False},
        {"id": "task-2", "text": "Practice stack operations", "course": "CSE2101", "done": False},
        {"id": "task-3", "text": "Review matrix properties", "course": "MAT1205", "done": True},
    ]
    return render_template(
        "index.html",
        courses=courses,
        deadlines=deadlines,
        groups=groups,
        tasks=tasks,
        today=today,
    )


@app.get("/health")
def health():
    """Simple Railway health-check endpoint."""
    return jsonify(status="ok", app="CampusFlow Demo"), 200


if __name__ == "__main__":
    # Useful for local testing. Railway runs the app with Gunicorn via Procfile.
    port = int(os.environ.get("PORT", "5000"))
    app.run(host="0.0.0.0", port=port, debug=False)
