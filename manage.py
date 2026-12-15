#!/usr/bin/env python
"""Run the nested Django project from the repository root."""

import os
import sys
from pathlib import Path


PROJECT_DIR = Path(__file__).resolve().parent / "myproject"
sys.path.insert(0, str(PROJECT_DIR))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "myproject.settings")


def main():
    try:
        from django.core.management import execute_from_command_line
    except ImportError as exc:
        raise ImportError(
            "Couldn't import Django. Install project dependencies with "
            "python -m pip install -r requirements.txt."
        ) from exc
    execute_from_command_line(sys.argv)


if __name__ == "__main__":
    main()
