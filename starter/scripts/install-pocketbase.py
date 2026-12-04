"""Install the pinned PocketBase release for the local operating system."""
import hashlib
import io
import platform
import tempfile
import urllib.request
import zipfile
from pathlib import Path

VERSION = "0.43.0"
CHECKSUMS = {
    ("Darwin", "arm64"): "461701ff53515564bf15d43feb7d172b92dfa4659be677c085914c442f61655f",
    ("Darwin", "amd64"): "001f4bc226e71781495b82a1db4e54c924672ffff4507fe340889a24b518b5ae",
    ("Linux", "arm64"): "81c07246885c3f257f6b325b65fb9658341e576bbb638cc0eedc1059849a169b",
    ("Linux", "amd64"): "ee919171755ee3fadec1dbf127010263157b6390fb4b1158902a5b1d8a816156",
}


def main() -> None:
    system = platform.system()
    machine = platform.machine().lower()
    arch = {"aarch64": "arm64", "x86_64": "amd64"}.get(machine, machine)
    checksum = CHECKSUMS.get((system, arch))
    if checksum is None:
        raise SystemExit(f"Unsupported PocketBase platform: {system} {machine}. Use macOS or Linux (including WSL).")
    destination = Path(".pocketbase") / f"pocketbase-{VERSION}"
    if not destination.exists():
        download(destination, checksum, system, arch)
    link = destination.parent / "pocketbase"
    if link.is_symlink() and link.readlink() == Path(destination.name):
        return
    with tempfile.TemporaryDirectory(dir=destination.parent) as temp:
        staged = Path(temp) / link.name
        staged.symlink_to(destination.name)
        staged.replace(link)


def download(destination: Path, checksum: str, system: str, arch: str) -> None:
    filename = f"pocketbase_{VERSION}_{system.lower()}_{arch}.zip"
    url = f"https://ganigeorgiev.com/meta/pocketbase/pocketbase/download/v{VERSION}/{filename}"
    with urllib.request.urlopen(url, timeout=60) as response:
        payload = response.read()
    if hashlib.sha256(payload).hexdigest() != checksum:
        raise SystemExit(f"PocketBase checksum mismatch for {filename}.")
    destination.parent.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=destination.parent) as temp:
        binary = Path(temp) / "pocketbase"
        with zipfile.ZipFile(io.BytesIO(payload)) as archive:
            binary.write_bytes(archive.read("pocketbase"))
        binary.chmod(0o755)
        binary.replace(destination)
    print(f"Installed PocketBase {VERSION}.")


if __name__ == "__main__":
    main()
