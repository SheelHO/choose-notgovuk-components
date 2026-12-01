#!/usr/bin/env python3
"""Generate an assessment evidence pack from a UI spec table.

Usage:
  python3 evidence-pack.py SPEC.md [--service NAME] [--phase alpha|beta|live] [--out DIR] [--format md|json]

SPEC.md contains the UI spec table from reference/journey-to-ui.md section 9:
  | # | Page | Purpose | Pattern | Components | Key content and rules | Failure states |

It writes three drafts (or prints them, or JSON):
  deviation-log.md      every component that needs a justification at assessment
  research-questions.md questions to test, per page, from its pattern and components
  show-and-tell.md      an outline for a show and tell or assessment walkthrough

These are prompts to fill in with the team's real evidence. Nothing here is evidence.
Exit status 2 on usage or parse errors.
"""
import json
import os
import re
import sys

# NotGovUK catalogue status (reference/catalogue.md). Anything not listed is "unknown".
OFFICIAL = {
    "BackLink", "Breadcrumbs", "Button", "Checkboxes", "DateInput", "Details", "ErrorMessage",
    "ErrorSummary", "FieldSet", "Fieldset", "FileUpload", "Footer", "GenericHeader", "Header",
    "InsetText", "NotificationBanner", "Pagination", "Panel", "PhaseBanner", "Radios", "Select",
    "ServiceNavigation", "SkipLink", "StartButton", "SummaryList", "Table", "Tabs", "Tag",
    "TaskList", "TextInput", "Textarea", "WarningText", "Hint", "Label", "Link", "SummaryCard",
    "ButtonGroup", "WidthContainer", "VisuallyHidden", "FormGroup", "Input", "CookieBanner",
    "GovUKPage", "NotGovUKPage", "SubmitButton", "Radio", "Checkbox",
}
# In the GOV.UK Design System but with no export and no styles in NotGovUK v0.19.5 (checked 2026-11-30).
# Styles and script must come from the govuk-frontend package. Always record as a deviation.
NO_NOTGOVUK = {"ExitThisPage", "CharacterCount", "Accordion", "PasswordInput", "Autocomplete",
               "LanguageNavigation", "Feedback"}
UNOFFICIAL = {"Aside", "Form", "FormField", "NavigationMenu", "Page", "SearchBox", "StandaloneInput"}
EXPERIMENTAL = {"Form", "SearchBox", "StandaloneInput", "CookieBanner", "NotificationBanner"}
# Official components that the Design System says to use sparingly or only in set places.
CAUTION = {
    "Select": "Last resort for public-facing services. Research should show radios or autocomplete do not work.",
    "Panel": "Only for confirmation and interruption pages, never in body content.",
    "Tabs": "Only for related content on one page, never as page navigation. Poor on mobile.",
    "Details": "Do not hide content most users need. Use only for content few need.",
    "Accordion": "Check whether plain headings and sections work better.",
    "WarningText": "Use only for something that has legal or significant consequences if missed.",
    "Breadcrumbs": "Do not combine with a back link on the same page.",
    "NotificationBanner": "Not for validation errors. Check against the current Design System page (marked experimental in NotGovUK).",
    "CookieBanner": "Marked experimental in NotGovUK. Check against the current Design System cookie banner pattern.",
}
SHELL = {
    "GenericHeader": "Off gov.uk shell. Record why the GOV.UK header is not used (domain rules), and that branding does not mimic GOV.UK.",
    "NotGovUKPage": "Off gov.uk shell. Record why the GOV.UK header is not used (domain rules), and that branding does not mimic GOV.UK.",
    "GovUKPage": "GOV.UK header is allowed only on gov.uk/[service] or [service].service.gov.uk. Confirm the domain and brand approval.",
    "Header": "GOV.UK header is allowed only on gov.uk/[service] or [service].service.gov.uk. Confirm the domain and brand approval.",
}

PATTERN_QUESTIONS = [
    (r"start", ["Do users understand what the service is for, who it is for and what they need before they start?",
                "Can users tell if they are eligible before they begin? Where do they go if not?"]),
    (r"eligib|check if", ["Do users understand why each eligibility question is asked?",
                          "What happens to someone who is not eligible, and where do they go next?"]),
    (r"task list", ["Can users tell what is done, what is next and what is optional?",
                    "Can they stop and come back? Do they know their answers were saved?"]),
    (r"check answers|check your answers", ["Do users notice and correct mistakes here?",
                                           "Do change links make sense to screen reader users, and do they return the user to this page?"]),
    (r"confirmation|done|complete", ["Do users know the service has finished and what happens next and when?",
                                     "Do they keep the reference number and know how to get in touch?"]),
    (r"payment|pay", ["Do users trust the payment step and know the total before they pay?",
                      "What do users do when payment fails or times out?"]),
    (r"upload|file", ["Can users get the file in the right format and size?",
                      "What happens if they cannot upload (phone camera, assisted digital, post)?"]),
    (r"address", ["Do users with unusual addresses (no postcode, overseas, new build) get through?"]),
    (r"date", ["Do users understand the date format and cope with not knowing a date?"]),
    (r"name", ["Do users with one name, many names or non-Latin names get through without being forced to split their name?"]),
    (r"email|phone|contact", ["Do users understand why contact details are needed and how they will be used?",
                              "What happens if they have no email or no phone?"]),
    (r"sign|login|account|password", ["Can users who forget details, or who lack a device, still get in?",
                                      "How do users with access needs cope with the security steps?"]),
    (r"error|problem|unavailable|not found|timeout", ["Do users understand what went wrong and what to do next?",
                                                      "Is the answer to 'what happened to my answers' clear?"]),
    (r"case|queue|dashboard|decision", ["Can staff find, understand and decide a case without leaving the page too often?",
                                        "Do staff using assistive technology, working alone and in teams, complete real tasks with realistic data?"]),
    (r"question|ask|radio|choose|select|input|enter", ["Do users understand the question without help text?",
                                                       "Do users know why we ask, and can they answer it? What do they do if they do not know?"]),
]
GENERIC_QUESTIONS = [
    "Can users with access needs complete this page with their usual tools (screen reader, magnification, speech recognition, keyboard only)?",
    "Does the page work at 320px wide and at 200 to 400% zoom?",
    "Do users understand the wording and reach the same meaning we intended?",
]
COMPONENT_QUESTIONS = {
    "Select": "Would radios or autocomplete work better for these users?",
    "Details": "Do users who need this content find it? Is it in the wrong place?",
    "Tabs": "Do users find the content in the other tabs?",
    "Table": "Can users read the table on mobile and with a screen reader? Are headers marked up correctly?",
    "FileUpload": "Can users with limited dexterity or assistive technology use the upload control?",
    "DateInput": "Do users enter dates the way the fields expect?",
    "Pagination": "Do users find items on later pages, and is there a better filter or search?",
    "Panel": "Does the confirmation say clearly what happens next?",
    "NotificationBanner": "Do users notice and understand the banner, and is it in the right place?",
    "WarningText": "Do users notice the warning and understand the consequence?",
}


def split_row(line):
    line = line.strip()
    if line.startswith("|"):
        line = line[1:]
    if line.endswith("|"):
        line = line[:-1]
    return [c.strip() for c in line.split("|")]


def parse_spec(text):
    lines = text.splitlines()
    header = None
    rows = []
    for ln in lines:
        if not ln.strip().startswith("|"):
            if header and rows:
                break
            continue
        cells = split_row(ln)
        if all(re.fullmatch(r":?-{2,}:?", c.replace(" ", "")) for c in cells if c):
            continue
        if header is None:
            low = [c.lower() for c in cells]
            if "page" in low and any(c.startswith("component") for c in low):
                header = low
            continue
        if len(cells) < len(header):
            cells += [""] * (len(header) - len(cells))
        rows.append(dict(zip(header, cells)))
    if header is None:
        raise ValueError("No UI spec table found. Expected a header row with Page and Components columns.")
    out = []
    for i, r in enumerate(rows, 1):
        def col(prefix):
            for k, v in r.items():
                if k.startswith(prefix):
                    return v
            return ""
        out.append(dict(
            n=col("#") or str(i), page=col("page"), purpose=col("purpose"), pattern=col("pattern"),
            components=col("component"), rules=col("key"), failures=col("failure"),
        ))
    if not out:
        raise ValueError("The UI spec table has no rows.")
    return out


KNOWN = OFFICIAL | UNOFFICIAL | EXPERIMENTAL | NO_NOTGOVUK | set(CAUTION) | set(SHELL)
KNOWN_LOOKUP = {k.lower(): k for k in KNOWN}


def component_names(cell):
    """Return [(name, optional)] from a Components cell.

    Cells are comma, semicolon or plus separated. A segment may be a code name
    (`Radios`), a display name (Error summary), or have extra words (Radios with hint).
    Plain capitalised words that are not known components are ignored, but
    PascalCase names such as MapPicker are kept as custom components.
    """
    out, seen = [], set()
    for seg in re.split(r"[,;+]|\band\b", cell):
        optional = "?" in seg
        seg = re.sub(r"\([^)]*\)", "", seg).replace("`", "").replace("?", "").strip()
        if not seg:
            continue
        words = seg.split()
        name = None
        for k in (len(words), 2, 1):
            if 0 < k <= len(words):
                cand = KNOWN_LOOKUP.get("".join(words[:k]).lower())
                if cand:
                    name = cand
                    break
        if name is None and re.fullmatch(r"[A-Z][a-z0-9]+(?:[A-Z][a-z0-9]+)+", words[0]):
            name = words[0]
        if name and name not in seen:
            seen.add(name)
            out.append((name, optional))
    return out


def classify(name):
    if name in NO_NOTGOVUK:
        return "No NotGovUK component", ("In the Design System but not in NotGovUK v0.19.5, and its styles are not in the NotGovUK stylesheet. "
                                          "Take Sass and script from govuk-frontend, then record the deviation.")
    if name in UNOFFICIAL:
        status = "Unofficial" + (" and experimental" if name in EXPERIMENTAL else "")
        return status, "Has no GOV.UK Design System equivalent. Record the research or constraint that justifies it."
    if name in SHELL:
        return "Shell", SHELL[name]
    if name in CAUTION:
        return "Official, use with care", CAUTION[name]
    if name in OFFICIAL:
        return "Official", ""
    return "Not in catalogue", "Not a known NotGovUK component. Custom or third-party: record why no existing component or pattern works, and the research that supports it."


def deviations(rows):
    out = []
    for r in rows:
        for name, optional in component_names(r["components"]):
            status, why = classify(name)
            if status == "Official":
                continue
            out.append(dict(page=f"{r['n']} {r['page']}", component=name, status=status,
                            prompt=why, optional=optional))
    return out


def questions(rows):
    out = []
    for r in rows:
        qs = []
        hay = f"{r['pattern']} {r['page']}".lower()
        for rx, items in PATTERN_QUESTIONS:
            if re.search(rx, hay):
                qs.extend(items)
        for name, _ in component_names(r["components"]):
            if name in COMPONENT_QUESTIONS:
                qs.append(COMPONENT_QUESTIONS[name])
        if r["failures"] and r["failures"].lower() not in {"n/a", "none", "-"}:
            qs.append(f"Failure states listed: {r['failures']}. Can users recover from each without help?")
        qs.extend(GENERIC_QUESTIONS)
        seen, uniq = set(), []
        for q in qs:
            if q not in seen:
                seen.add(q)
                uniq.append(q)
        out.append(dict(page=f"{r['n']} {r['page']}", pattern=r["pattern"], questions=uniq))
    return out


def md_escape(s):
    return s.replace("|", "\\|")


def render_deviation_log(service, phase, devs):
    o = [f"# Deviation log: {service}, {phase}", "",
         "Every row is something an assessor may ask about (Service Standard point 13, and points 4 and 5 where it affects usability). "
         "Fill in the last four columns with real evidence. Remove a row only if the component is removed from the build.", ""]
    if not devs:
        o.append("No components needing justification were found in the spec. This lists only what the spec names, so check the built UI too.")
        return "\n".join(o) + "\n"
    o += ["| Page | Component | Status | Why it needs a record | Why we use it | Research or constraint | Evidence link | Decision and owner |",
          "| --- | --- | --- | --- | --- | --- | --- | --- |"]
    for d in devs:
        why = d["prompt"] + (" (marked optional in the spec)" if d["optional"] else "")
        o.append(f"| {md_escape(d['page'])} | {d['component']} | {d['status']} | {md_escape(why)} |  |  |  |  |")
    o += ["", "Also record, if any apply: custom CSS added, props or modifiers outside the package, content that differs from the Design System pattern, "
          "and anything you could contribute back to the Design System community."]
    return "\n".join(o) + "\n"


def render_questions(service, phase, qs):
    o = [f"# Research questions: {service}, {phase}", "",
         "Draft questions to take into usability testing, one section per page. Pick the ones that match your riskiest assumptions, "
         "and add your own. Include people with access needs in every round. Record findings and the change made as a result (Service Standard points 1, 4 and 8).", ""]
    for q in qs:
        o.append(f"## {q['page']}")
        if q["pattern"]:
            o.append(f"Pattern: {q['pattern']}")
            o.append("")
        for item in q["questions"]:
            o.append(f"- [ ] {item}")
        o.append("")
    return "\n".join(o)


def render_show_and_tell(service, phase, rows, devs):
    o = [f"# Show and tell outline: {service}, {phase}", "",
         "About 30 minutes. Walk the real service, not slides. Replace each prompt with something you can show.", "",
         "## 1. The problem and the users (3 min) (points 1, 2)",
         "- Who the users are, in their words, including people with access needs",
         "- The whole problem we are solving and what is out of scope", "",
         "## 2. The journey (10 min) (points 2, 3, 4)"]
    for r in rows:
        o.append(f"- {r['n']}. {r['page']}: {r['purpose'] or 'purpose'}"
                 + (f" ({r['pattern']})" if r["pattern"] else ""))
    o += ["- Show an error state and recovery, and the offline route (phone, post, assisted digital)", "",
          "## 3. What we learned and changed (5 min) (points 1, 8)",
          "- One finding from research and the change we made because of it",
          "- One finding from analytics and the change we made because of it", "",
          "## 4. Accessibility (4 min) (point 5)",
          "- Latest audit result, what was fixed and what remains",
          "- Assistive technology testing with disabled users: who, what we found",
          "- Accessibility statement status", "",
          "## 5. Choices that differ from the Design System (3 min) (point 13)"]
    if devs:
        for d in devs[:8]:
            o.append(f"- {d['page']}: {d['component']} ({d['status']})")
        if len(devs) > 8:
            o.append(f"- and {len(devs) - 8} more in the deviation log")
    else:
        o.append("- None listed in the spec")
    o += ["", "## 6. Data and operating the service (3 min) (points 9, 10, 14)",
          "- KPIs, baselines, targets, what we publish and where",
          "- Monitoring, support, security and privacy (DPIA, pen test)", "",
          "## 7. Team, ways of working, what next (2 min) (points 6, 7, 11, 12)",
          "- Roles, cadence, backlog, tools chosen and why, code repo and licence",
          "- Risks and what we need from assessors or sponsors"]
    return "\n".join(o) + "\n"


def main(argv):
    args = argv[1:]
    if not args or args[0].startswith("-"):
        print(__doc__)
        return 2
    spec = args[0]

    def opt(name, default):
        if name in args:
            i = args.index(name)
            if i + 1 < len(args):
                return args[i + 1]
        return default

    service = opt("--service", "<service name>")
    phase = opt("--phase", "<phase>")
    out_dir = opt("--out", None)
    fmt = opt("--format", "md")
    try:
        with open(spec, encoding="utf-8") as fh:
            rows = parse_spec(fh.read())
    except (OSError, ValueError) as e:
        print(f"error: {e}", file=sys.stderr)
        return 2
    devs = deviations(rows)
    qs = questions(rows)
    docs = {
        "deviation-log.md": render_deviation_log(service, phase, devs),
        "research-questions.md": render_questions(service, phase, qs),
        "show-and-tell.md": render_show_and_tell(service, phase, rows, devs),
    }
    if fmt == "json":
        print(json.dumps(dict(pages=len(rows), deviations=devs, questions=qs), indent=2))
        return 0
    if out_dir:
        os.makedirs(out_dir, exist_ok=True)
        for name, body in docs.items():
            with open(os.path.join(out_dir, name), "w", encoding="utf-8") as fh:
                fh.write(body)
        print(f"{len(rows)} pages, {len(devs)} components needing a record. Wrote {', '.join(docs)} to {out_dir}")
    else:
        for name, body in docs.items():
            print(f"<!-- {name} -->\n{body}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
