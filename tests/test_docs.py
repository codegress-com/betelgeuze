import re
import unittest
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]


class DocumentationTests(unittest.TestCase):
    def test_relative_documentation_links_resolve(self):
        documents = [
            ROOT / "README.md", ROOT / "AGENTS.md", ROOT / "CONTRIBUTING.md",
            ROOT / "SECURITY.md", ROOT / "starter/README.md", ROOT / "starter/AGENTS.md",
            *(ROOT / "docs").glob("*.md"), *(ROOT / "starter/docs").glob("*.md"),
        ]
        for document in documents:
            content = document.read_text(encoding="utf-8")
            for link in re.findall(r"\[[^\]\n]+\]\(([^\s)]+)\)", content):
                target = unquote(link.partition("#")[0])
                if target and "://" not in target and not target.startswith("mailto:"):
                    with self.subTest(document=document.name, link=link):
                        self.assertTrue((document.parent / target).exists())
