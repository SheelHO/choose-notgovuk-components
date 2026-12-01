#!/usr/bin/env python3
"""Scan UI source for GOV.UK Design System / accessibility anti-patterns.

Usage: python3 audit-ui.py PATH [--format text|json]

Static, regex-based. It finds likely problems, not all problems, and a clean
run does not prove accessibility or that a service will pass assessment.
Exit status is 1 if any 'error' was found.
"""
import json
import os
import re
import sys

EXTS = {".tsx", ".jsx", ".html", ".njk", ".scss", ".css", ".ts", ".js", ".mdx"}
SKIP_DIRS = {"node_modules", ".git", "dist", "build", ".next", "coverage"}

# (id, severity, regex, files, point, message)
RULES = [
    ("img-alt", "error", r"<img\b(?![^>]*\balt\s*=)[^>]*>", None, "5",
     "Image without alt. Use alt text, or alt=\"\" for decorative images."),
    ("html-lang", "error", r"<html\b(?![^>]*\blang\s*=)[^>]*>", {".html", ".njk"}, "5",
     "<html> without lang attribute."),
    ("block-paste", "error", r"onPaste\s*=\s*\{[^}]*preventDefault|onpaste\s*=\s*[\"']return false", None, "5",
     "Paste is blocked. Never disable paste in inputs."),
    ("placeholder", "warn", r"\bplaceholder\s*=", None, "4",
     "Placeholder text. Use a visible label and hint instead; never as label, hint or example."),
    ("maxlength", "warn", r"\bmax[Ll]ength\s*=", None, "4",
     "maxlength truncates input silently. Validate on submit, or use a character count."),
    ("type-number", "warn", r"type\s*=\s*[\"']number[\"']", None, "5",
     "type=\"number\" is discouraged. Use a text input with inputMode=\"numeric\"."),
    ("disabled-button", "warn", r"<(?:Button|SubmitButton|StartButton|button)\b[^>]*\bdisabled\b", None, "4",
     "Disabled button. Avoid unless research supports it; show an error instead."),
    ("preselected", "warn", r"\b(?:defaultChecked|checked)\s*=\s*\{?\s*true\b|\bdefaultValue\s*=\s*[\"'][^\"']+[\"'][^>]*(?:Radios|Select)", None, "4",
     "Pre-selected radio, checkbox or select for a question. Do not pre-select answers."),
    ("blank-target", "warn", r"target\s*=\s*[\"']_blank[\"'](?![^>]*opens in new tab)", None, "4",
     "Link opens a new tab. Avoid, or put \"opens in new tab\" in the link text."),
    ("vague-link", "warn", r">\s*(?:click here|here|read more|more details?|more info)\s*<", None, "4",
     "Vague link text. Use descriptive text that makes sense out of context."),
    ("error-wording", "warn", r"\b(?:Please|please|Sorry|sorry|Oops|oops|invalid|Invalid|You forgot|you forgot)\b(?=[^<>{}]*[.\"'<])", {".tsx", ".jsx", ".html", ".njk", ".mdx"}, "4",
     "Banned or weak error wording (please/sorry/oops/invalid/you forgot). Say what is wrong and how to fix it."),
    ("generic-error", "warn", r"This field is required|An error occurred|Something went wrong|Select an option\b", None, "4",
     "Vague error message. Name the field, and say what the user needs to do."),
    ("validate-on-blur", "warn", r"onBlur\s*=\s*\{[^}]*(?:valid|error)", None, "4",
     "Validating on blur. Validate on submit (and always on the server)."),
    ("captcha", "warn", r"(?i)recaptcha|hcaptcha|captcha", None, "5",
     "CAPTCHA. The Design System advises against it (accessibility and usability)."),
    ("autofocus", "warn", r"\bautoFocus\b|\bautofocus\b", None, "5",
     "autoFocus can disorient screen reader users. Only move focus to the error summary on errors."),
    ("submit-label", "info", r">\s*Submit\s*<", None, "4",
     "Button labelled \"Submit\". Name the action (Continue, Save and continue, Confirm and send)."),
    ("govuk-header", "info", r"\bGovUKPage\b|<Header\b|\bgovuk-header\b(?!__)", None, "13",
     "GOV.UK header/page. Allowed only on gov.uk/[service], [service].service.gov.uk, [blog].blog.gov.uk."),
    ("panel", "info", r"<Panel\b", None, "13",
     "Panel. Only for confirmation and interruption pages, never in body content."),
    ("select", "info", r"<Select\b", None, "4",
     "Select. Last resort in public-facing services; consider radios or autocomplete."),
    ("unofficial", "info", r"<(?:Aside|Form|FormField|NavigationMenu|SearchBox|StandaloneInput)\b", None, "13",
     "Unofficial NotGovUK component, not a GOV.UK Design System component. Record the research or constraint behind it."),
    ("hard-coded-colour", "info", r"#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b(?![0-9a-fA-F])", {".tsx", ".jsx", ".scss", ".css", ".html", ".njk"}, "13",
     "Hard-coded colour. Prefer the package functional colours so brand and contrast updates flow through."),
    ("inline-style", "info", r"\bstyle\s*=\s*\{\{|\bstyle\s*=\s*\"[^\"]+\"", {".tsx", ".jsx", ".html", ".njk"}, "13",
     "Inline style. Prefer package classes and modifiers; add local CSS only for genuinely new layout."),
]

H1 = re.compile(r"<h1\b|govuk-heading-xl|<Fieldset[^>]*legend|<h1>", re.I)


def scan_file(path):
    ext = os.path.splitext(path)[1]
    try:
        with open(path, encoding="utf-8", errors="replace") as fh:
            text = fh.read()
    except OSError:
        return []
    lines = text.splitlines()
    out = []
    for rid, sev, pat, exts, point, msg in RULES:
        if exts and ext not in exts:
            continue
        rx = re.compile(pat)
        for i, line in enumerate(lines, 1):
            if rid == "error-wording":
                # The Design System's own failure-page headings use "Sorry" for serious system failures.
                line = re.sub(r"Sorry, (?:there is a problem with the service|the service is unavailable)", "", line)
            if rx.search(line):
                out.append(dict(file=path, line=i, rule=rid, severity=sev, point=point, message=msg))
    if ext in {".tsx", ".jsx", ".html", ".njk"}:
        # Count <h1> per exported component, since one file can hold several page components.
        starts = [i for i, ln in enumerate(lines) if re.match(r"export (?:const|function|default function)\b", ln)] or [0]
        bounds = starts + [len(lines)]
        if starts[0] != 0:
            bounds = [0] + bounds
        for a, b in zip(bounds, bounds[1:]):
            h1s = [i for i in range(a, b) if re.search(r"<h1\b", lines[i])]
            if len(h1s) > 1:
                out.append(dict(file=path, line=h1s[1] + 1, rule="multiple-h1", severity="warn", point="4",
                                message="More than one <h1> in this page or component. A page has one h1, and on question pages it is the question."))
        if "ErrorMessage" in text and "ErrorSummary" not in text:
            out.append(dict(file=path, line=1, rule="error-without-summary", severity="warn", point="4",
                            message="ErrorMessage used without an ErrorSummary. Always show a summary at the top, even for one error."))
        if re.search(r"<main\b|<Page\b", text) and not re.search(r"SkipLink|skip-link|<Page\b|NotGovUKPage|GovUKPage", text):
            out.append(dict(file=path, line=1, rule="no-skip-link", severity="warn", point="5",
                            message="<main> without a skip link in this file. Confirm the shell provides one that targets main."))
        if re.search(r"<(?:Radios|Checkboxes)\b", text) and not re.search(r"Fieldset|legend|<Radios\b[^>]*(?:legend|title|label)|<Checkboxes\b[^>]*(?:legend|title|label)", text, re.I):
            out.append(dict(file=path, line=1, rule="group-no-legend", severity="warn", point="5",
                            message="Radios/Checkboxes with no visible legend or label. The question should be the h1/legend."))
    return out


def walk(root):
    if os.path.isfile(root):
        yield root
        return
    for d, dirs, files in os.walk(root):
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
        for f in files:
            if os.path.splitext(f)[1] in EXTS:
                yield os.path.join(d, f)


def main(argv):
    args = [a for a in argv[1:] if not a.startswith("--")]
    fmt = "json" if "--format" in argv and argv[argv.index("--format") + 1:argv.index("--format") + 2] == ["json"] else "text"
    if fmt == "json":
        args = [a for a in args if a != "json"]
    if not args:
        print(__doc__)
        return 2
    findings = []
    for p in walk(args[0]):
        findings.extend(scan_file(p))
    order = {"error": 0, "warn": 1, "info": 2}
    findings.sort(key=lambda f: (order[f["severity"]], f["file"], f["line"]))
    counts = {s: sum(1 for f in findings if f["severity"] == s) for s in order}
    if fmt == "json":
        print(json.dumps({"counts": counts, "findings": findings}, indent=2))
    else:
        for f in findings:
            print(f"{f['severity'].upper():5} {f['file']}:{f['line']} [{f['rule']}] (point {f['point']}) {f['message']}")
        print(f"\n{counts['error']} error, {counts['warn']} warn, {counts['info']} info")
        print("Static scan only. A clean run is not proof of accessibility or of a pass.")
    return 1 if counts["error"] else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
