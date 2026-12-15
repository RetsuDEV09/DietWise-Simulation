"""Serve the DietWise front end locally with Python's standard library."""

from __future__ import annotations

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parent


def main() -> None:
    parser = argparse.ArgumentParser(description="Run the DietWise web app locally.")
    parser.add_argument("--host", default="127.0.0.1", help="Host address (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8000, help="Port number (default: 8000)")
    args = parser.parse_args()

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


if __name__ == "__main__":
    main()
