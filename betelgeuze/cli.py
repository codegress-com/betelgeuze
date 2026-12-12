import argparse
import json
import sys
from pathlib import Path

from .feedback import DECISIONS, add_feedback, import_feedback, list_feedback, resolve_feedback
from .project import MARKER, PHASES, check_traceability, find_project, init_project, install_skills, write_json


def parser() -> argparse.ArgumentParser:
    root = argparse.ArgumentParser(prog="betelgeuze", description="Design, build, and refine interactive prototypes.")
    package = json.loads((Path(__file__).resolve().parents[1] / "package.json").read_text(encoding="utf-8"))
    root.add_argument("--version", action="version", version=f"betelgeuze {package['version']}")
    commands = root.add_subparsers(dest="command", required=True)
    init = commands.add_parser("init", help="Scaffold a new prototype directory")
    init.add_argument("destination", type=Path)
    init.add_argument("--name", required=True)
    install = commands.add_parser("install-skills", help="Install the portable agent skills")
    install.add_argument("destination", type=Path)
    commands.add_parser("status", help="Show the current project phase and open feedback")
    phase = commands.add_parser("phase", help="Record the current workflow phase")
    phase.add_argument("name", choices=PHASES)
    commands.add_parser("check", help="Validate brief, FDD, and scenario traceability")

    feedback = commands.add_parser("feedback", help="Capture and reconcile review feedback")
    actions = feedback.add_subparsers(dest="action", required=True)
    add = actions.add_parser("add", help="Record a note from a review")
    add.add_argument("message")
    add.add_argument("--route", required=True)
    add.add_argument("--revision", required=True)
    load = actions.add_parser("import", help="Import a preview feedback export")
    load.add_argument("export", type=Path)
    listing = actions.add_parser("list", help="Read review notes")
    listing.add_argument("--json", action="store_true")
    resolve = actions.add_parser("resolve", help="Record a note's disposition")
    resolve.add_argument("id")
    resolve.add_argument("decision", choices=DECISIONS)
    resolve.add_argument("--reason", required=True)
    resolve.add_argument("--reference", help="Functional requirement updated by applied feedback")
    return root


def run(args: argparse.Namespace) -> int:
    if args.command == "init":
        init_project(args.destination.absolute(), args.name)
        print(f"Prototype created in {args.destination}.")
        return 0
    if args.command == "install-skills":
        print("\n".join(install_skills(args.destination)))
        return 0

    project, config = find_project(Path.cwd())
    if args.command == "status":
        count = sum(note["status"] == "open" for note in list_feedback(project))
        print(f'{config["name"]} | {config["phase"]} | {count} open feedback item(s)')
    elif args.command == "phase":
        config["phase"] = args.name
        write_json(project / MARKER, config)
        print(f"Phase set to {args.name}.")
    elif args.command == "check":
        errors = check_traceability(project)
        if errors:
            print("\n".join(errors), file=sys.stderr)
            return 1
        print("FDD traceability passed.")
    elif args.action == "add":
        print(add_feedback(project, args.message, args.route, args.revision))
    elif args.action == "import":
        imported, existing = import_feedback(project, args.export)
        print(f"Imported {imported}. Preserved {existing} existing.")
    elif args.action == "list":
        records = list_feedback(project)
        if args.json:
            print(json.dumps(records, ensure_ascii=False, indent=2))
        elif records:
            for note in records:
                print(f'{note["id"]}  {note["status"]}  {note["route"]}  {note["revision"]}\n  {note["message"]}')
                if "reason" in note:
                    reference = f' ({note["reference"]})' if "reference" in note else ""
                    print(f'  Decision: {note["reason"]}{reference}')
        else:
            print("No feedback recorded.")
    else:
        resolve_feedback(project, args.id, args.decision, args.reason, args.reference)
        print(f"{args.id} marked {args.decision}.")
    return 0


def main() -> int:
    args = parser().parse_args()
    try:
        return run(args)
    except (OSError, ValueError) as error:
        print(f"betelgeuze: {error}", file=sys.stderr)
        return 1
