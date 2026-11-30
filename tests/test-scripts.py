#!/usr/bin/env python3
"""Fast tests for the Python scripts. No browser, no npm. Run: python3 tests/test-scripts.py
Checks that each script flags what it should on the bad fixtures and stays quiet on the good ones.
Exit status 1 on any failure."""
import json
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPTS = os.path.join(HERE, "..", "scripts")
failures = []


def run(script, *args):
    r = subprocess.run([sys.executable, "-I", os.path.join(SCRIPTS, script), *args], capture_output=True, text=True)
    return r.returncode, r.stdout, r.stderr


def check(name, ok, detail=""):
    print(("ok   " if ok else "FAIL ") + name + ("" if ok else f": {detail}"))
    if not ok:
        failures.append(name)


# content-check
code, out, _ = run("content-check.py", os.path.join(HERE, "fixtures", "BadContent.tsx"), "--format", "json")
rules = {f["rule"] for f in json.loads(out)["findings"]}
expected = {"sentence-case", "word-to-avoid", "please", "ampersand", "range-dash", "ordinal-date", "money-decimals",
            "eg-ie", "etc", "negative-contraction", "long-sentence", "block-capitals", "button-label", "link-text", "phrase-to-avoid"}
check("content-check finds every planted problem", expected <= rules, f"missing: {sorted(expected - rules)}")
code, out, _ = run("content-check.py", os.path.join(HERE, "fixtures", "GoodContent.tsx"), "--format", "json")
good = json.loads(out)["findings"]
check("content-check is quiet on good content", not [f for f in good if f["severity"] == "warn"], str([f["rule"] for f in good]))
code, _, _ = run("content-check.py", os.path.join(HERE, "fixtures", "BadContent.tsx"), "--strict")
check("content-check --strict exits 1 on warns", code == 1, f"exit {code}")
code, _, _ = run("content-check.py", os.path.join(HERE, "fixtures", "BadContent.tsx"))
check("content-check exits 0 without --strict", code == 0, f"exit {code}")

# evidence-pack
code, out, _ = run("evidence-pack.py", os.path.join(HERE, "fixtures", "spec.md"), "--format", "json")
d = json.loads(out)
status = {x["component"]: x["status"] for x in d["deviations"]}
check("evidence-pack flags Select, Details, Panel as use with care", all(status.get(c) == "Official, use with care" for c in ("Select", "Details", "Panel")), str(status))
check("evidence-pack flags CharacterCount and ExitThisPage as having no NotGovUK component",
      status.get("CharacterCount") == "No NotGovUK component" and status.get("ExitThisPage") == "No NotGovUK component", str(status))
check("evidence-pack flags an unknown PascalCase name as custom", status.get("MapPicker") == "Not in catalogue", str(status))
check("evidence-pack flags Aside as unofficial", status.get("Aside") == "Unofficial", str(status))
check("evidence-pack does not flag plain official components", "StartButton" not in status and "InsetText" not in status, str(status))
code, _, err = run("evidence-pack.py", os.path.join(HERE, "fixtures", "BadContent.tsx"))
check("evidence-pack exits 2 when there is no spec table", code == 2, f"exit {code} {err[:60]}")

# audit-ui
code, out, _ = run("audit-ui.py", os.path.join(HERE, "..", "templates"))
check("audit-ui reports no errors or warns on the templates", "0 error, 0 warn" in out, out[-120:])

print(f"\n{len(failures)} failed")
sys.exit(1 if failures else 0)
