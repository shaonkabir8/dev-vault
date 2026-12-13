#!/usr/bin/env python3
"""Draft extractor for the dev-vault snippet candidate pool.

Reads snippets/index.json and emits one draft record per candidate as JSONL.
Nothing is written into the repository unless --out names a file, because
promotion of a candidate to a resource stays a manual, reviewed step.
Standard library only.
"""
from __future__ import annotations

import argparse
import json
import os
import sys

INDEX = "snippets/index.json"
PROMOTION_MIN = 15
PROMOTION_MAX = 20
NOTE = "Promote by hand: confirm the licence, write the resource entry, then delete the candidate."


def load(path):
    if not os.path.isfile(path):
        sys.exit("draft_extract: index not found: %s" % path)
    with open(path, "r", encoding="utf-8") as handle:
        data = json.load(handle)
    if isinstance(data, list):
        return data
    if isinstance(data, dict):
        for key in ("snippets", "items", "resources", "entries"):
            if isinstance(data.get(key), list):
                return data[key]
        return [data]
    sys.exit("draft_extract: unsupported index structure")


def first_of(record, keys):
    for key in keys:
        if record.get(key):
            return str(record[key])
    return ""


def draft(record, position):
    if isinstance(record, dict):
        source = first_of(record, ("id", "slug", "key", "name")) or "record-%03d" % position
        title = first_of(record, ("title", "name", "label", "description")).replace("\n", " ")
        url = first_of(record, ("url", "link", "href", "homepage", "source"))
        path = first_of(record, ("path", "file"))
    else:
        source = "record-%03d" % position
        title = str(record)
        url = ""
        path = ""
    return {
        "draft_id": "draft-%03d" % position,
        "source_id": source,
        "title": title,
        "url": url,
        "path": path,
        "promotion": "manual",
        "status": "pending_review",
        "notes": NOTE,
    }


def main(argv=None):
    parser = argparse.ArgumentParser(
        prog="draft_extract.py",
        description="Turn snippet candidates into reviewable drafts.",
    )
    parser.add_argument("--index", default=INDEX, help="candidate pool (default: %s)" % INDEX)
    parser.add_argument("--out", default="", help="write JSONL to this file instead of stdout")
    parser.add_argument("--limit", type=int, default=0, help="cap the number of drafts emitted")
    args = parser.parse_args(argv)

    records = load(args.index)
    drafts = [draft(record, position) for position, record in enumerate(records, start=1)]
    if args.limit > 0:
        drafts = drafts[: args.limit]

    blob = "\n".join(json.dumps(item, ensure_ascii=False, sort_keys=True) for item in drafts)
    if blob:
        blob += "\n"

    if args.out:
        with open(args.out, "w", encoding="utf-8") as handle:
            handle.write(blob)
        sys.stderr.write("draft_extract: wrote %d drafts to %s\n" % (len(drafts), args.out))
    else:
        sys.stdout.write(blob)

    sys.stderr.write(
        "draft_extract: %d candidates staged; promote %d-%d of them manually\n"
        % (len(drafts), PROMOTION_MIN, PROMOTION_MAX)
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
