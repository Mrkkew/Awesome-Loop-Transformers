"""Run the tutorial notebooks and prove the committed copies match the source.

Nothing here is a unit test. It answers two questions the repository cannot
answer by reading files:

1. Does `tutorials/build_notebooks.py` still execute end to end on a clean
   machine with current versions of torch and matplotlib?
2. Is the committed `.ipynb` still generated from that script, or has someone
   hand-edited the JSON?

Outputs are compared by cell source, not by PNG bytes, because a chart drawn by
a newer matplotlib is legitimately different from the one committed here.

Usage: python tutorials/check_notebooks.py
"""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
NOTEBOOKS = ["loop-transformers.ipynb", "loop-transformers.zh-CN.ipynb"]


def sources(path: Path) -> list[tuple[str, str]]:
    nb = json.loads(path.read_text(encoding="utf-8"))
    return [(cell["cell_type"], "".join(cell["source"])) for cell in nb["cells"]]


def errors(path: Path) -> list[str]:
    nb = json.loads(path.read_text(encoding="utf-8"))
    found = []
    for i, cell in enumerate(nb["cells"]):
        for out in cell.get("outputs", []):
            if out.get("output_type") == "error":
                name = out.get("ename", "error")
                found.append(f"{path.name} cell {i}: {name}")
    return found


def main() -> int:
    with tempfile.TemporaryDirectory() as tmp:
        before = Path(tmp)
        for name in NOTEBOOKS:
            src = HERE / name
            if not src.exists():
                print(f"missing notebook: {src}", file=sys.stderr)
                return 1
            shutil.copy2(src, before / name)

        print("executing tutorials/build_notebooks.py --execute")
        proc = subprocess.run(
            [sys.executable, str(HERE / "build_notebooks.py"), "--execute"],
            cwd=HERE.parent,
        )
        if proc.returncode != 0:
            print("builder failed", file=sys.stderr)
            return proc.returncode

        problems: list[str] = []
        for name in NOTEBOOKS:
            old = sources(before / name)
            new = sources(HERE / name)
            if old != new:
                diff = [
                    i
                    for i, (a, b) in enumerate(zip(old, new))
                    if a != b
                ]
                where = f"cell(s) {diff[:5]}" if diff else f"{len(old)} vs {len(new)} cells"
                problems.append(f"{name}: committed copy is not what the script builds ({where})")
            problems.extend(errors(HERE / name))
            print(f"{name}: {len(new)} cells")

        if problems:
            print()
            for p in problems:
                print("problem:", p, file=sys.stderr)
            print(
                "\nRun `python tutorials/build_notebooks.py --execute` and commit the "
                "notebooks it writes.",
                file=sys.stderr,
            )
            return 1

        print("notebooks execute cleanly and match the generator")
        return 0


if __name__ == "__main__":
    raise SystemExit(main())
