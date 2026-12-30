import os
import subprocess
import sys

print("PORT-related env:", {k: v for k, v in os.environ.items() if "PORT" in k.upper()}, flush=True)

subprocess.run([sys.executable, "manage.py", "migrate", "--noinput"], check=True)
subprocess.run([sys.executable, "manage.py", "collectstatic", "--noinput"], check=True)

port = os.environ.get("PORT", "8000")
print("Binding gunicorn to port", port, flush=True)
os.execvp(
    sys.executable,
    [sys.executable, "-m", "gunicorn", "config.wsgi:application",
     "--bind", f"0.0.0.0:{port}", "--workers", "2",
     "--access-logfile", "-", "--error-logfile", "-"],
)