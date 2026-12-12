import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CLI = ROOT / "bin/betelgeuze"


class WorkflowTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.project = self.root / "review workspace"
        self.run_cli("init", str(self.project), "--name", "Customer review", cwd=self.root)

    def run_cli(self, *args, cwd=None, expected=0):
        result = subprocess.run(
            [sys.executable, str(CLI), *args], cwd=cwd or self.project,
            text=True, capture_output=True,
        )
        self.assertEqual(result.returncode, expected, result.stdout + result.stderr)
        return result.stdout.strip()

    def populate_specification(self):
        (self.project / "docs/BRIEF.md").write_text("### REQ-001 Search the catalog\n", encoding="utf-8")
        (self.project / "docs/FDD.md").write_text(
            "# Specification\n"
            "### FR-001 Search by order number\n"
            "### BR-001 Match the number exactly\n"
            "### AC-001 Only the matching order appears\n"
            "## Traceability\n"
            "| Requirement | Function | Business rule | Acceptance | Scenario |\n"
            "| --- | --- | --- | --- | --- |\n"
            "| REQ-001 | FR-001 | BR-001 | AC-001 | SC-001 |\n",
            encoding="utf-8",
        )
        (self.project / "qa/SCENARIOS.md").write_text("### SC-001 Search with an existing number\n", encoding="utf-8")

    def test_scaffold_and_progress_from_nested_directory(self):
        self.assertTrue((self.project / "package-lock.json").is_file())
        self.assertEqual((self.project / ".gitignore").read_text(), (ROOT / "starter/gitignore.template").read_text())
        self.assertFalse((self.project / "gitignore.template").exists())
        self.assertTrue((self.project / "components/ui/button.tsx").is_file())
        self.assertTrue((self.project / "pb_migrations/1760000000_create_feedback.js").is_file())
        self.assertFalse((self.project / "node_modules").exists())
        self.assertFalse((self.project / ".env.local").exists())
        self.assertFalse((self.project / ".pocketbase").exists())
        self.assertEqual(self.run_cli("status"), "Customer review | brief | 0 open feedback item(s)")
        self.run_cli("phase", "design", cwd=self.project / "app")
        self.assertIn(" | design | ", self.run_cli("status"))
        self.run_cli("init", str(self.project), "--name", "Replacement", expected=1)
        self.assertIn("Customer review", self.run_cli("status"))

    def test_install_is_repeatable_and_preserves_a_custom_skill(self):
        destination = self.root / "skills"
        first = self.run_cli("install-skills", str(destination))
        self.assertEqual(first.count("Installed "), 4)
        skill = destination / "bgx-start" / "SKILL.md"
        skill.write_text("Custom instructions\n", encoding="utf-8")
        again = self.run_cli("install-skills", str(destination))
        self.assertIn("Preserved existing bgx-start", again)
        self.assertEqual(again.count("Already installed "), 3)
        self.assertEqual(skill.read_text(encoding="utf-8"), "Custom instructions\n")

    def test_install_includes_and_preserves_visual_references(self):
        destination = self.root / "skills"
        self.run_cli("install-skills", str(destination))
        library = destination / "bgx-design/references/visual-directions"
        self.assertEqual(len(list(library.glob("*.png"))), 60)
        self.assertTrue((library / "index.md").is_file())
        reference = library / "01-meridian.png"
        self.assertEqual(reference.read_bytes(), (ROOT / "skills/bgx-design/references/visual-directions/01-meridian.png").read_bytes())
        reference.write_bytes(b"local reference")
        self.run_cli("install-skills", str(destination))
        self.assertEqual(reference.read_bytes(), b"local reference")

    def test_npm_package_installs_and_scaffolds_with_gitignore(self):
        pack = subprocess.run(
            ["npm", "pack", "--silent", "--pack-destination", str(self.root)],
            cwd=ROOT, text=True, capture_output=True, check=True,
        )
        archive = self.root / pack.stdout.strip()
        prefix = self.root / "npm-prefix"
        subprocess.run(
            ["npm", "install", "--global", "--prefix", str(prefix),
             "--no-audit", "--no-fund", str(archive)],
            cwd=self.root, text=True, capture_output=True, check=True,
        )
        installed_cli = prefix / "bin" / "betelgeuze"
        version = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))["version"]
        self.assertEqual(self.run_cli("--version"), f"betelgeuze {version}")
        installed_version = subprocess.run(
            [str(installed_cli), "--version"], cwd=self.root, text=True, capture_output=True, check=True,
        )
        self.assertEqual(installed_version.stdout.strip(), f"betelgeuze {version}")
        packaged_project = self.root / "packaged project"
        subprocess.run(
            [str(installed_cli), "init", str(packaged_project), "--name", "Packaged"],
            cwd=self.root, text=True, capture_output=True, check=True,
        )
        self.assertEqual(
            (packaged_project / ".gitignore").read_text(),
            (ROOT / "starter/.gitignore").read_text(),
        )
        self.assertFalse((packaged_project / "gitignore.template").exists())
        self.assertTrue((packaged_project / ".env.example").is_file())
        skills = self.root / "packaged-skills"
        subprocess.run(
            [str(installed_cli), "install-skills", str(skills)],
            cwd=self.root, text=True, capture_output=True, check=True,
        )
        self.assertEqual(len(list(skills.glob("bgx-*/SKILL.md"))), 4)

    def test_traceability_needs_defined_and_covered_requirements(self):
        self.run_cli("check", expected=1)
        self.populate_specification()
        self.assertIn("passed", self.run_cli("check"))
        file = self.project / "docs/FDD.md"
        file.write_text(file.read_text(encoding="utf-8").replace("| SC-001 |", "| SC-099 |"), encoding="utf-8")
        self.run_cli("check", expected=1)

    def test_import_preserves_disposition_and_validates_before_writing(self):
        source = self.root / "review.json"
        note = {"id": "demofeedback001", "message": "Show order number.", "route": "/orders", "revision": "r3"}
        invalid = dict(note, id="demofeedback002", route="//example.test")
        source.write_text(json.dumps({"schema": 1, "items": [note, invalid]}), encoding="utf-8")
        self.run_cli("feedback", "import", str(source), expected=1)
        self.assertEqual(json.loads(self.run_cli("feedback", "list", "--json")), [])

        source.write_text(json.dumps({"schema": 1, "items": [note]}), encoding="utf-8")
        self.assertIn("Imported 1", self.run_cli("feedback", "import", str(source)))
        self.run_cli("feedback", "resolve", "pb-demofeedback001", "applied", "--reference", "FR-001",
                     "--reason", "Implemented", expected=1)
        self.populate_specification()
        self.run_cli("feedback", "resolve", "pb-demofeedback001", "applied", "--reference", "FR-001",
                     "--reason", "Implemented")
        self.assertIn("Preserved 1", self.run_cli("feedback", "import", str(source)))
        records = json.loads(self.run_cli("feedback", "list", "--json"))
        self.assertEqual((records[0]["status"], records[0]["reference"]), ("applied", "FR-001"))
        self.assertIn("0 open", self.run_cli("status"))

    def test_manual_feedback_is_recorded_with_context(self):
        key = self.run_cli("feedback", "add", "Add a date filter.", "--route", "/orders", "--revision", "r4")
        self.assertRegex(key, r"^note-[a-f0-9]{12}$")
        self.assertIn("1 open", self.run_cli("status"))
        self.run_cli("feedback", "resolve", key, "deferred", "--reason", "Consider in the next review.")
        self.assertIn("deferred", self.run_cli("feedback", "list"))
