import json
import os
import re
import shutil
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MARKER = ".betelgeuze/project.json"
SKIP = {
    ".betelgeuze", ".git", ".next", ".next-test", ".pocketbase", "__pycache__", "node_modules", "pb_data", "pb_public",
    "playwright-report", "test-results", "next-env.d.ts", "tsconfig.tsbuildinfo",
}
PHASES = ("brief", "design", "prototype", "review")
ID = re.compile(r"^(REQ|FR|BR|AC|SC)-[0-9]{3,}$")


def init_project(destination: Path, name: str) -> None:
    name = name.strip()
    if not name or len(name) > 120 or any(not character.isprintable() for character in name):
        raise ValueError("Provide a printable project name of 1–120 characters.")
    if destination.exists() or destination.is_symlink():
        raise ValueError(f"{destination} already exists. Choose a new directory.")
    destination.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".betelgeuze-", dir=destination.parent) as temp:
        draft = Path(temp) / "starter"
        shutil.copytree(
            ROOT / "starter", draft,
            ignore=lambda _, names: [item for item in names if item in SKIP or
                                     (item.startswith(".env") and item != ".env.example")],
        )
        # npm excludes .gitignore files from package archives.
        ignore_template = draft / "gitignore.template"
        if not (draft / ".gitignore").exists():
            shutil.copyfile(ignore_template, draft / ".gitignore")
        ignore_template.unlink()
        marker = draft / MARKER
        marker.parent.mkdir(exist_ok=True)
        marker.write_text(json.dumps({"schema": 1, "name": name, "phase": "brief"}, indent=2) + "\n",
                          encoding="utf-8")
        # Reserve the destination before moving the complete scaffold into place.
        destination.mkdir()
        try:
            draft.replace(destination)
        except OSError:
            try:
                destination.rmdir()
            except OSError:
                pass
            raise


def find_project(start: Path) -> tuple[Path, dict]:
    for path in (start, *start.parents):
        marker = path / MARKER
        if marker.is_file():
            config = json.loads(marker.read_text(encoding="utf-8"))
            if (not isinstance(config, dict) or config.get("schema") != 1
                    or not isinstance(config.get("name"), str)
                    or config.get("phase") not in PHASES):
                raise ValueError(f"Unsupported project configuration in {marker}.")
            return path, config
    raise ValueError("Run this command inside a Betelgeuze project.")


def headings(document: str) -> list[str]:
    return re.findall(r"^#{2,6}\s+((?:REQ|FR|BR|AC|SC)-[0-9]{3,})(?=\s|$)", document, re.M)


def check_traceability(project: Path) -> list[str]:
    documents = {
        "REQ": "docs/BRIEF.md",
        "FR": "docs/FDD.md", "BR": "docs/FDD.md", "AC": "docs/FDD.md",
        "SC": "qa/SCENARIOS.md",
    }
    contents = {path: (project / path).read_text(encoding="utf-8")
                for path in set(documents.values())}
    errors = []
    defined = set()
    for prefix, path in documents.items():
        ids = [item for item in headings(contents[path]) if item.startswith(prefix + "-")]
        if not ids and prefix != "BR":
            errors.append(f"{path} needs at least one {prefix} heading.")
        if len(set(ids)) != len(ids):
            errors.append(f"{path} contains duplicate {prefix} IDs.")
        defined.update(ids)

    section = re.search(r"^## Traceability\s*\n(.*?)(?=^#{1,2} |\Z)",
                        contents["docs/FDD.md"], flags=re.M | re.S)
    if not section:
        return errors + ["docs/FDD.md needs a Traceability section."]

    covered = set()
    rows = 0
    for line in section.group(1).splitlines():
        if not line.startswith("| REQ-"):
            continue
        rows += 1
        cells = [cell.strip() for cell in line.strip("|").split("|")]
        if len(cells) != len(documents):
            errors.append(f"Traceability row needs five columns: {line}")
            continue
        for expected, cell in zip(documents, cells):
            if expected == "BR" and cell == "—":
                continue
            for item in map(str.strip, cell.split(",")):
                if not ID.fullmatch(item) or not item.startswith(expected + "-") or item not in defined:
                    errors.append(f"Invalid or undefined {expected} reference: {item}")
                else:
                    covered.add(item)
    if not rows:
        errors.append("Add a traceability row for each requirement and its acceptance paths.")
    errors.extend(f"{item} is missing from traceability." for item in sorted(defined - covered))
    return errors


def write_json(path: Path, data: dict, *, replace: bool = True) -> bool:
    """Publish a complete file. Imports may preserve an existing destination."""
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=path.parent, delete=False) as handle:
        temp = Path(handle.name)
        try:
            json.dump(data, handle, ensure_ascii=False, indent=2)
            handle.write("\n")
            handle.flush()
            if replace:
                temp.replace(path)
            else:
                try:
                    os.link(temp, path)
                except FileExistsError:
                    return False
        finally:
            temp.unlink(missing_ok=True)
    return True


def install_skills(destination: Path) -> list[str]:
    installed = []
    for skill in sorted((ROOT / "skills").iterdir()):
        source = skill / "SKILL.md"
        target = destination / skill.name / "SKILL.md"
        target.parent.mkdir(parents=True, exist_ok=True)
        content = source.read_text(encoding="utf-8")
        try:
            with target.open("x", encoding="utf-8") as file:
                file.write(content)
            installed.append(f"Installed {skill.name}")
        except FileExistsError:
            status = "Already installed" if target.read_text(encoding="utf-8") == content else "Preserved existing"
            installed.append(f"{status} {skill.name}")
        # Install supporting references without replacing local customizations.
        references = skill / "references"
        if references.is_dir():
            for source_file in references.rglob("*"):
                if not source_file.is_file():
                    continue
                target_file = destination / skill.name / "references" / source_file.relative_to(references)
                target_file.parent.mkdir(parents=True, exist_ok=True)
                try:
                    with source_file.open("rb") as source_handle, target_file.open("xb") as target_handle:
                        shutil.copyfileobj(source_handle, target_handle)
                except FileExistsError:
                    pass
    return installed
