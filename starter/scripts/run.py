"""Run a loopback-only Next.js and PocketBase preview."""
import argparse
import os
import signal
import subprocess
import tempfile
import time
from urllib.error import URLError
from urllib.request import urlopen


def stop(_signal, _frame):
    raise SystemExit(0)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--demo", action="store_true")
    parser.add_argument("--test", action="store_true")
    parser.add_argument("--web-port", type=int, default=3000)
    parser.add_argument("--db-port", type=int, default=8090)
    args = parser.parse_args()
    if args.test:
        args.demo = True
        with tempfile.TemporaryDirectory(prefix="test-data-", dir=".pocketbase") as data:
            return serve(args, data)
    return serve(args, ".pocketbase/demo-data" if args.demo else ".pocketbase/local-data")


def serve(args: argparse.Namespace, data: str) -> int:
    pb = ["./scripts/pocketbase", f"--dir={data}", "--automigrate=false", "--dev=false"]
    base_url = f"http://127.0.0.1:{args.db_port}"
    subprocess.run([*pb, "migrate", "up"], check=True)
    seed = [*pb, "seed-local"]
    if args.demo:
        seed.append("fixtures")
    subprocess.run(seed, check=True)
    print("Local PocketBase and preview admin: admin@betelgeuze.dev / betelgeuze-demo", flush=True)
    signal.signal(signal.SIGTERM, stop)
    processes = []
    try:
        database = subprocess.Popen([
            *pb, "serve", f"--http=127.0.0.1:{args.db_port}",
            f"--origins=http://127.0.0.1:{args.web_port},http://localhost:{args.web_port}",
        ], start_new_session=True)
        processes.append(database)
        for _ in range(100):
            if database.poll() is not None:
                return database.returncode or 1
            try:
                with urlopen(f"{base_url}/api/health", timeout=1):
                    break
            except URLError:
                time.sleep(0.1)
        else:
            raise SystemExit("PocketBase did not start.")
        if database.poll() is not None:
            return database.returncode or 1

        env = os.environ | {"NEXT_PUBLIC_POCKETBASE_URL": base_url}
        if args.test:
            env["BETELGEUZE_NEXT_DIST_DIR"] = ".next-test"
        web = subprocess.Popen([
            "npm", "run", "dev", "--",
            "--hostname", "127.0.0.1", "--port", str(args.web_port),
        ], env=env, start_new_session=True)
        processes.append(web)
        while all(process.poll() is None for process in processes):
            time.sleep(0.2)
        return next(process.returncode or 1 for process in processes if process.returncode is not None)
    except KeyboardInterrupt:
        return 0
    finally:
        for process in reversed(processes):
            try:
                os.killpg(process.pid, signal.SIGTERM)
            except ProcessLookupError:
                continue
            try:
                process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                os.killpg(process.pid, signal.SIGKILL)
                process.wait()


if __name__ == "__main__":
    raise SystemExit(main())
