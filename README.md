# CampusFlow Demo

A deliberately lightweight presentation/demo version of CampusFlow. It shows a student dashboard with sample courses, upcoming deadlines, study groups, and a small interactive checklist.

## What this demo includes

- Flask serves one dashboard page.
- `/health` returns a simple JSON health response for deployment checks.
- Course, deadline, and study-group cards use sample data in `main.py`.
- The checklist can be added to and checked off in the browser. It is saved in that browser's `localStorage` only.

## What it does not include

There is no login, user account system, MySQL database, SQLAlchemy, API-based data persistence, or shared student data. The content is demo/sample content. This keeps the prototype small and easy to deploy for a class presentation.

## Run locally (Windows)

1. Install Python 3.10 or newer.
2. Open a terminal in this folder.
3. Create and activate a virtual environment:

   ```powershell
   py -m venv .venv
   .venv\Scripts\activate
   ```

4. Install dependencies:

   ```powershell
   py -m pip install -r requirements.txt
   ```

5. Run the app:

   ```powershell
   py main.py
   ```

6. Open `http://127.0.0.1:5000`.

## Deploy to Railway (recommended simple setup)

This project intentionally uses Railway's Railpack builder, not Docker. There is no Dockerfile, no custom Python launcher, and no nested application folder.

1. Create a **new GitHub repository**, for example `campusflow-demo`.
2. Upload the contents of this folder directly into the repository root. `main.py`, `requirements.txt`, and `Procfile` must be visible at the top level.
3. In Railway, create a new project and deploy the new GitHub repository as a service.
4. In the service settings, use the Railpack builder (not Dockerfile).
5. Keep Root Directory blank or `/`.
6. Keep the Custom Build Command and Custom Start Command blank. The `Procfile` supplies the start command.
7. Do not add a manually defined `PORT` variable. Railway provides `PORT` at runtime.
8. Deploy, then use Settings → Networking → Generate Domain.
9. Optional: set the Healthcheck Path to `/health`.

The `Procfile` contains:

```text
web: gunicorn --bind 0.0.0.0:$PORT --workers 1 --threads 4 --timeout 60 main:app
```

Railpack runs this Procfile command through a shell, so `$PORT` is expanded. Do not add a Dockerfile or override the start command for this version.

## Project structure

```text
campusflow-demo/
├── main.py
├── requirements.txt
├── Procfile
├── README.md
├── .gitignore
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
    └── js/
        └── app.js
```
