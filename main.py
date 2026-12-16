"""Run the DietWise app with Django, or use --static for simulator-only mode."""

from __future__ import annotations

import argparse
import os
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parent


def main() -> None:
    parser = argparse.ArgumentParser(description="Run the DietWise web app locally.")
    parser.add_argument("--host", default="0.0.0.0", help="Host address (default: 0.0.0.0)")
    parser.add_argument("--port", type=int, default=8000, help="Port number (default: 8000)")
    parser.add_argument(
        "--static", action="store_true",
        help="Serve only the browser-based simulator without the nutrition diary API.",
    )
    args = parser.parse_args()

    if not args.static:
        run_django(args.host, args.port)
        return

    handler = partial(SimpleHTTPRequestHandler, directory=str(PROJECT_ROOT))
    try:
        with ThreadingHTTPServer((args.host, args.port), handler) as server:
            address, port = server.server_address[:2]
            print(f"DietWise is running at http://{address}:{port}")
            print("Press Ctrl+C to stop the server.")
            server.serve_forever()
    except KeyboardInterrupt:
        print("\nDietWise server stopped.")
    except OSError as error:
        print(f"Could not start the server on {args.host}:{args.port}: {error}")
        print("Try another port, for example: python main.py --port 8080")


def run_django(host: str, port: int) -> None:
    """Start Django so the dashboard page and its JSON API share one origin."""
    project_dir = PROJECT_ROOT / "myproject"
    sys.path.insert(0, str(project_dir))
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "myproject.settings")

    try:
        import django
        from django.core.management import call_command, execute_from_command_line
    except ImportError as error:
        raise SystemExit(
            "Django is required for Nutrition Analysis. Install dependencies with "
            "python -m pip install -r requirements.txt, or use --static for the simulator only."
        ) from error

    django.setup()
    # The migration only adds the nutrition tables and seeds the current food catalog.
    call_command("migrate", interactive=False)
    print(f"DietWise (with Nutrition Analysis) is running at http://{host}:{port}")
    execute_from_command_line([
        str(PROJECT_ROOT / "manage.py"), "runserver", f"{host}:{port}", "--noreload",
    ])


if __name__ == "__main__":
    main()
