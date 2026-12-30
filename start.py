import os
import socket
import subprocess
import sys
import urllib.request


def can_bind(port):
    s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    try:
        s.bind(("0.0.0.0", port))
        return True
    except OSError:
        return False
    finally:
        s.close()


subprocess.run([sys.executable, "manage.py", "migrate", "--noinput"], check=True)
subprocess.run([sys.executable, "manage.py", "collectstatic", "--noinput"], check=True)

port = os.environ.get("PORT")
if not port:
    if can_bind(9400):
        port = "9400"
        print("9400 is free, binding gunicorn there", flush=True)
    else:
        print("9400 is already in use, probing it...", flush=True)
        try:
            r = urllib.request.urlopen("http://127.0.0.1:9400/", timeout=3)
            print("9400 answered:", r.status, dict(r.headers), r.read(300), flush=True)
        except Exception as e:
            print("9400 probe result:", repr(e), flush=True)
        port = "8000"

print("Binding gunicorn to port", port, flush=True)
os.execvp(
    sys.executable,
    [sys.executable, "-m", "gunicorn", "config.wsgi:application",
     "--bind", f"0.0.0.0:{port}", "--workers", "2",
     "--access-logfile", "-", "--error-logfile", "-"],
)