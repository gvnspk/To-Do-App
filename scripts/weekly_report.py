#!/usr/bin/env python3
"""Week 8: Python refresher — generate a weekly learning report from logs.
TODO(week-8): parse docs/learning-log/week-*.md and summarise topics + DSA counts."""
import pathlib

def main() -> None:
    logs = sorted(pathlib.Path("docs/learning-log").glob("week-*.md"))
    print(f"Learning logs found: {len(logs)}")
    for log in logs:
        print("-", log.name)

if __name__ == "__main__":
    main()
