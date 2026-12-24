#!/usr/bin/env python3
"""Read-only, reproducible FigCraft token evidence (Python standard library only).

Regenerate the checked-in candidate evidence, without opening/mutating FigCraft:
  python3 scripts/measure-cinematic-tokens.py > tests/fixtures/cinematic-tokens.json
For a later immutable candidate, pass --archive .figcraft-mcp-output/cinematic/10-....figcraft.
To verify delivered bytes against the same evidence, pass --archive NusaWing.figcraft
and --staged-file <the candidate path recorded in the fixture>.

Writes JSON only to stdout. No native commands, image sampling, browser, clock,
network, or filesystem mutation is involved. This does not verify rendering.
"""

import argparse
import hashlib
import io
import json
import math
from pathlib import Path, PurePosixPath
import sys
import zipfile


ROOT = Path(__file__).resolve().parent.parent
DEFAULT_ARCHIVE = ".figcraft-mcp-output/cinematic/09-borderless-glass.figcraft"
CINEMATIC_COLLECTION = "Cinematic / Color"
CSS_NAMES = {
    "--canvas": "cinema/canvas",
    "--surface": "cinema/surface",
    "--tint": "cinema/soft",
    "--panel": "cinema/panel",
    "--ink": "cinema/ink",
    "--muted": "cinema/muted",
    "--line": "cinema/soft-line",
    "--line-strong": "cinema/border",
    "--red": "cinema/accent",
    "--red-deep": "cinema/accent-hover",
    "--on-accent": "cinema/on-image",
    "--scene": "cinema/scene",
    "--navigation-glass": "cinema/navigation-glass",
    "--glass-panel": "cinema/glass-panel",
    "--glass-panel-strong": "cinema/glass-panel-strong",
    "--glass-outline": "cinema/glass-outline",
    "--glass-highlight": "cinema/glass-highlight",
}
SELECTOR_ROLES = {
    "on-image": "cinema/on-image",
    "scene": "cinema/scene",
    "navigation-glass": "cinema/navigation-glass",
}
CSS_ONLY_ROLES = ["--red-pressed", "--red-soft", "--focus", "--success", "--danger"]


def require(condition, message):
    if not condition:
        raise ValueError(message)


def unique_objects(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, f"duplicate JSON key: {key}")
        result[key] = value
    return result


def digest(data):
    return hashlib.sha256(data).hexdigest()


def byte_channel(value):
    # Match JS Math.round for non-negative channels, not Python's ties-to-even.
    return math.floor(value * 255 + 0.5)


def resolve_color(variable_id, mode_id, variables, seen=()):
    require(variable_id not in seen, f"cyclic native color reference: {variable_id}")
    require(variable_id in variables, f"missing native color reference: {variable_id}")
    variable = variables[variable_id]
    require(variable["resolvedType"] == "color", f"not a color: {variable_id}")
    require(mode_id in variable["values"], f"missing mode {mode_id} on {variable_id}")
    paint = variable["values"][mode_id]
    if paint["type"] == "color":
        value = paint["value"]
        rgba = [value[channel] for channel in "rgba"]
    elif paint["type"] == "colorAlpha":
        value = paint["value"]
        rgba = resolve_color(value["variable"], mode_id, variables, (*seen, variable_id))[:]
        opacity = value["opacity"]
        require(isinstance(opacity, (int, float)) and math.isfinite(opacity)
                and 0 <= opacity <= 1, f"invalid opacity: {variable_id}")
        rgba[3] *= opacity
    else:
        raise ValueError(f"unsupported native color type: {paint['type']}")
    require(all(isinstance(channel, (int, float)) and math.isfinite(channel)
                and 0 <= channel <= 1 for channel in rgba), f"invalid RGBA: {variable_id}")
    return rgba


def measure(archive_path, staged_file):
    staged = PurePosixPath(staged_file)
    require(not staged.is_absolute() and ".." not in staged.parts,
            "staged-file must be a project-relative path without traversal")
    require(staged.parent == PurePosixPath(".figcraft-mcp-output/cinematic")
            and staged.suffix == ".figcraft", "staged-file must identify a cinematic candidate")
    archive_bytes = archive_path.read_bytes()
    with zipfile.ZipFile(io.BytesIO(archive_bytes)) as archive:
        infos = archive.infolist()
        names = [member.filename for member in infos]
        require(len(names) == len(set(names)), "duplicate ZIP member name")
        require(names.count("document.json") == 1, "exactly one document.json is required")
        require(archive.testzip() is None, "ZIP member CRC integrity failed")
        members = []
        document_bytes = None
        for member in sorted(infos, key=lambda item: item.filename):
            member_path = PurePosixPath(member.filename)
            require(not member_path.is_absolute() and ".." not in member_path.parts,
                    f"unsafe ZIP member name: {member.filename}")
            data = archive.read(member)
            members.append({"name": member.filename, "size": len(data), "sha256": digest(data)})
            if member.filename == "document.json":
                document_bytes = data
    document = json.loads(document_bytes, object_pairs_hook=unique_objects)
    require(document.get("format") == "figcraft" and document.get("version") == 1,
            "expected a version-1 FigCraft document")
    source_collections = document["variables"]["collections"]
    source_variables = document["variables"]["variables"]
    collections_by_id = {item["id"]: item for item in source_collections}
    variables_by_id = {item["id"]: item for item in source_variables}
    require(len(collections_by_id) == len(source_collections), "duplicate collection ID")
    require(len(variables_by_id) == len(source_variables), "duplicate variable ID")
    for variable in source_variables:
        require(variable["collection"] in collections_by_id, "variable collection is missing")
        collection = collections_by_id[variable["collection"]]
        modes = [mode["id"] for mode in collection["modes"]]
        require(len(modes) == len(set(modes)), "duplicate native mode ID")
        require(set(variable["values"]) == set(modes),
                f"missing/extra mode on {variable['id']}")
    collections = []
    for collection in source_collections:
        entries = []
        for variable in source_variables:
            if variable["collection"] != collection["id"]:
                continue
            entry = {key: variable[key] for key in ("id", "name", "collection", "resolvedType", "values")}
            if variable["resolvedType"] == "color":
                entry["resolvedColors"] = {}
                for mode in collection["modes"]:
                    rgba = resolve_color(variable["id"], mode["id"], variables_by_id)
                    entry["resolvedColors"][mode["id"]] = {
                        "rgba": rgba,
                        "hex": "#" + "".join(f"{byte_channel(channel):02X}" for channel in rgba),
                    }
            entries.append(entry)
        require(len({entry['name'] for entry in entries}) == len(entries),
                f"duplicate variable name within {collection['name']}")
        collections.append({"id": collection["id"], "name": collection["name"],
                            "modes": collection["modes"], "variables": entries})
    cinematic = [item for item in collections if item["name"] == CINEMATIC_COLLECTION]
    require(len(cinematic) == 1, "one exact Cinematic / Color collection is required; legacy Color is not a fallback")
    cinematic = cinematic[0]
    require(len(cinematic["modes"]) == 1, "the cinematic mapping requires one explicit native mode")
    by_name = {item["name"]: item for item in cinematic["variables"]}

    def mapping(name):
        require(name in by_name, f"missing cinematic role: {name}")
        return {"collection": cinematic["id"], "variable": by_name[name]["id"],
                "name": name, "mode": cinematic["modes"][0]["id"]}

    return {
        "schemaVersion": 1,
        "source": {"file": "NusaWing.figcraft", "stagedFile": staged.as_posix(),
                   "sha256": digest(archive_bytes), "documentMember": "document.json",
                   "documentSha256": digest(document_bytes)},
        "archive": {"members": members},
        "document": {"format": document["format"], "version": document["version"],
                     "name": document["name"], "pageCount": len(document["pages"]),
                     "nodeCount": len(document["nodes"])},
        "collections": collections,
        "cssMappings": {key: mapping(name) for key, name in CSS_NAMES.items()},
        "selectorRoles": {key: mapping(name) for key, name in SELECTOR_ROLES.items()},
        "cssOnlyRoles": CSS_ONLY_ROLES,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--archive", default=DEFAULT_ARCHIVE, help="FigCraft ZIP to read (relative to project root)")
    parser.add_argument("--staged-file", help="candidate provenance when reading a delivered copy")
    args = parser.parse_args()
    archive = Path(args.archive)
    if not archive.is_absolute():
        archive = ROOT / archive
    try:
        staged = args.staged_file or archive.resolve().relative_to(ROOT).as_posix()
        result = measure(archive, staged)
    except (OSError, ValueError, KeyError, TypeError, zipfile.BadZipFile) as error:
        parser.exit(1, f"Cinematic token measurement failed: {error}\n")
    json.dump(result, sys.stdout, indent=2, ensure_ascii=False, allow_nan=False)
    sys.stdout.write("\n")


if __name__ == "__main__":
    main()
