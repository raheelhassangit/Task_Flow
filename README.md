# TaskFlow

A team task management app: projects, roles, tasks, comments, notifications and a dashboard.

**Live demo:** https://taskflow-ai.duckdns.org
**API docs (Swagger):** https://taskflow-ai.duckdns.org/api/docs/

## Features

- Email-based sign-up and JWT login with refresh token rotation and blacklisting
- Password reset and password change
- Projects with Owner, Admin and Member roles
- Tasks with status, priority, due date, assignee, search, filters and ordering
- Comments on tasks
- In-app notifications for assignments and comments, plus assignment emails
- Dashboard and per-project summaries, including overdue tasks
- API rate limiting

## Tech stack

| Layer | Tools |
|---|---|
| Backend | Django, Django REST Framework, Simple JWT, drf-spectacular |
| Frontend | React, Vite, Tailwind CSS, TanStack Query, React Router |
| Data | PostgreSQL (Neon), Redis |
| Background jobs | Celery with Beat |
| Email | Brevo via django-anymail |
| Deployment | Docker Compose, Caddy, Gunicorn, WhiteNoise, Oracle Cloud VM |

## Architecture

```mermaid
flowchart LR
    U[Browser] -->|HTTPS| C[Caddy]
    C --> D[Gunicorn + Django<br>API and React build]
    D --> P[(Neon PostgreSQL)]
    D --> R[(Redis<br>queue and cache)]
    R --> W[Celery worker + Beat]
    W --> P
    W --> B[Brevo email]
    D -->|password reset| B
```

## Run locally

Requires Docker.

```bash
git clone https://github.com/raheelhassangit/Task_Flow.git
cd Task_Flow
git checkout prod
cp .env.example .env        # set SECRET_KEY and DB_PASSWORD
docker compose up --build
```

Open http://localhost:8000. To create an admin account:

```bash
docker compose exec web python manage.py createsuperuser
```

With `DEBUG=True`, emails are printed to the console by default.

## Deployment

The app runs on a 1 GB Oracle Cloud VM using `compose.vm.yml`: Caddy (automatic HTTPS), the Django app, a Celery worker and a password-protected Redis. PostgreSQL is hosted on Neon.

```bash
git pull
docker compose -f compose.vm.yml up -d --build
```

## Problems solved during deployment

- **VM had no outbound internet:** the cloud security list had no egress rules.
- **"CSRF token missing" on password reset:** an admin session cookie was picked up by DRF's session authentication. The API now uses JWT only.
- **Emails rejected with 401:** the server's IP had to be authorised in Brevo.