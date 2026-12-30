import os
import subprocess
import sys

subprocess.run([sys.executable, "manage.py", "migrate", "--noinput"], check=True)
subprocess.run([sys.executable, "manage.py", "collectstatic", "--noinput"], check=True)

port = os.environ.get("PORT", "8000")
os.execvp(
    sys.executable,
    [sys.executable, "-m", "gunicorn", "config.wsgi:application",
     "--bind", f"0.0.0.0:{port}", "--workers", "2"],
)