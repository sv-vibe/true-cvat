"""Check the downstream manifest against the release candidate without running Docker."""

import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "docs/maintainers/downstream-files.txt"


def copy_sources(dockerfile: Path) -> set[str]:
    """The fork uses single-line, literal COPY sources or copies from earlier stages."""
    sources = set()
    for line in dockerfile.read_text().splitlines():
        words = line.split()
        if not words or words[0].upper() not in ("COPY", "ADD"):
            continue
        if len(words) < 3 or line.rstrip().endswith("\\"):
            raise SystemExit(f"Review unsupported build input in {dockerfile.name}: {line}")
        if words[1].startswith("--from="):
            continue
        if words[1].startswith("--"):
            raise SystemExit(f"Review unsupported build input in {dockerfile.name}: {line}")
        sources.update(words[1:-1])
    return sources


def main() -> None:
    entries = MANIFEST.read_text().splitlines()
    tracked = subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT, text=True)
    files = set(tracked.split("\0")[:-1])
    directories = {f"{p}/" for name in files for p in Path(name).parents if p != Path(".")}
    available = files | directories

    # Inputs consumed outside COPY, including the upstream hash guard and post-build checks.
    required = {
        "Dockerfile",
        "Dockerfile.ui.dockerignore",
        ".dockerignore",
        "build-server.sh",
        "build-ui.sh",
        "verify/policy_bundle.sh",
        "helm-chart/",
        "helm-chart-nuclio/",
        "docs/",
        "GLOSSARY.md",
    }
    for name in ("Dockerfile.server", "Dockerfile.ui"):
        required.add(name)
        for source in copy_sources(ROOT / name):
            required.add(source + "/" if source + "/" in directories else source)

    errors = [f"Unknown manifest entry: {entry!r}" for entry in entries if entry not in available]
    prefixes = tuple(entry for entry in entries if entry.endswith("/"))
    for path in sorted(required):
        if path not in available:
            errors.append(f"Missing tracked input: {path}")
        elif path not in entries and not path.startswith(prefixes):
            errors.append(f"Missing from downstream manifest: {path}")
    if errors:
        raise SystemExit("\n".join(errors))
    print("Downstream manifest covers the tracked build inputs.")


if __name__ == "__main__":
    main()
