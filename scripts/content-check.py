#!/usr/bin/env python3
"""Check the wording in UI source against GOV.UK style guide rules.

Usage: python3 content-check.py PATH [--format text|json] [--strict] [--allow "Home Office,Companies House"]

Reads user-facing text from .tsx .jsx .html .njk .md .mdx: text inside elements, and string values of
props such as label, hint, title, error and message. Checks it against rules taken from the GOV.UK A to Z
style guide (words to avoid, "and" not ampersands, "to" in date and time ranges, no ordinals in dates,
money without .00, sentence case, no block capitals, sentences over 25 words, no "please") and the
Service Manual (button and link text).

Static and heuristic. It finds likely problems in the words, not whether the content meets the user's
needs, and a clean run says nothing about research. Exit status 1 only with --strict and at least one warn.
Style guide read 2026-11-30: https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/style-guides/a-to-z-style-guide
"""
import json
import os
import re
import sys

EXTS = {".tsx", ".jsx", ".html", ".njk", ".md", ".mdx"}
SKIP_DIRS = {"node_modules", ".git", "dist", "build", ".next", "coverage"}

# Strong cases: the style guide says avoid these (with its alternatives). Exceptions exist, so they are warns to review.
AVOID = {
    "agenda": "plan (unless it is a meeting agenda)", "advance": "improve, or something more specific",
    "collaborate": "work with", "combat": "solve, fix or something more specific",
    "counter": "prevent, or rephrase", "dialogue": "spoke to, or discussion",
    "disincentivise": "discourage or deter", "empower": "allow or give permission",
    "facilitate": "say what you are doing, such as run", "foster": "encourage or help",
    "incentivise": "encourage or motivate", "initiate": "start or begin", "leverage": "influence or use",
    "liaise": "work with", "overarching": "encompassing", "robust": "well thought out or comprehensive",
    "streamline": "simplify or remove unnecessary administration", "strengthening": "say what you are doing",
    "tackle": "stop, solve or deal with", "transform": "describe what you are changing",
    "utilise": "use", "pledge": "plan to, or we are going to",
}
# Ambiguous in everyday use: the guide allows exceptions, so these are for a person to judge.
CHECK = {
    "deliver": "make, create, provide or a more specific term", "deploy": "use, build, create (unless software)",
    "focus": "work on or concentrate on", "impact": "have an effect on or influence (unless a collision)",
    "key": "important or significant (unless it unlocks something)", "land": "get or achieve",
    "progress": "work on, develop or make progress", "promote": "recommend or support",
    "commit": "plan to, or we are going to", "drive": "create, cause or encourage",
    "hub": "website or service", "portal": "website or service",
}
PHRASES = {
    "in order to": "to", "going forward": "from now on or in the future", "moving forward": "from now on or in the future",
    "one-stop shop": "website or service", "ring fencing": "separate", "slim down": "make smaller or reduce the size",
}

MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec"
# Words that may be capitalised mid-heading without breaking sentence case. Extend with --allow.
PROPER = {
    "GOV.UK", "UK", "NHS", "HMRC", "DVLA", "DWP", "I", "Home", "Office", "English", "Welsh", "Scotland", "England", "Wales",
    "Northern", "Ireland", "Britain", "British", "January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday",
    "Saturday", "Sunday", "Notify", "Companies", "House", "Crown", "Revenue", "Customs", "PDF", "ID", "OK", "VAT", "PAYE",
}
ACRONYMS = {"GOV.UK", "UK", "NHS", "HMRC", "DVLA", "DWP", "PDF", "ID", "VAT", "PAYE", "HTML", "CSS", "URL", "VAT", "NI", "PIN", "SMS", "FAQ", "API", "EU", "USA", "UTC", "GMT", "BST", "CV", "OK", "A", "I"}

HEADING_TAGS = {"h1", "h2", "h3", "h4", "h5", "h6", "legend", "label", "caption", "th"}
BUTTON_TAGS = {"button", "Button", "StartButton", "SubmitButton"}
LINK_TAGS = {"a", "A", "Link", "BackLink"}
HEADING_PROPS = {"label", "title", "legend", "heading", "caption"}
TEXT_PROPS = {"label", "hint", "title", "error", "message", "legend", "alt", "aria-label", "caption", "description", "text", "heading", "content"}
BAD_BUTTONS = {"submit", "click here", "ok", "go", "click", "here", "yes please", "send it"}
BAD_LINKS = {"click here", "here", "read more", "more", "more info", "more details", "link", "this link", "click"}


def line_of(text, pos):
    return text.count("\n", 0, pos) + 1


def extract(path, text):
    """Yield (line, kind, string). kind is heading, button, link or body."""
    ext = os.path.splitext(path)[1]
    if ext in {".md", ".mdx"}:
        t = re.sub(r"```.*?```", lambda m: "\n" * m.group(0).count("\n"), text, flags=re.S)
        for i, ln in enumerate(t.splitlines(), 1):
            ln = re.sub(r"`[^`]*`", "", ln)
            ln = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", ln)
            m = re.match(r"\s*(#{1,6})\s+(.*)", ln)
            if m:
                yield i, "heading", m.group(2).strip()
            elif ln.strip() and not ln.lstrip().startswith(("|", "<")):
                yield i, "body", re.sub(r"^\s*(?:[-*+]|\d+\.)\s+", "", ln).strip()
        return
    # element text: <tag ...>text</
    for m in re.finditer(r"<([A-Za-z][\w.]*)\b[^<>]*>([^<>{}]*)</", text):
        s = " ".join(m.group(2).split())
        if re.search(r"[A-Za-z]{2}", s):
            tag = m.group(1)
            kind = "heading" if tag in HEADING_TAGS else "button" if tag in BUTTON_TAGS else "link" if tag in LINK_TAGS else "body"
            yield line_of(text, m.start(2)), kind, s
    # string props and object values: label="..." or label: '...'
    for m in re.finditer(r"""\b([A-Za-z-]+)\s*[=:]\s*\{?\s*(["'`])((?:\\.|(?!\2).)*?)\2""", text):
        if m.group(1) in TEXT_PROPS:
            s = " ".join(re.sub(r"\$\{[^}]*\}", "", m.group(3)).split())
            has_text = bool(re.search(r"[A-Za-z]{2}", s))
            looks_like_code = bool(re.fullmatch(r"[\w./#:?=&%-]+", s)) and " " not in s
            short_label = m.group(1) in {"label", "title", "heading", "legend"} and " " not in s and bool(re.search(r"[A-Za-z]", s))
            if m.group(1) != "alt" and has_text and (not looks_like_code or short_label):
                kind = "heading" if m.group(1) in HEADING_PROPS else "body"
                yield line_of(text, m.start(3)), kind, s
    # bare strings in ExampleItem lists: { children: 'text' }
    for m in re.finditer(r"""\bchildren\s*:\s*(["'])((?:\\.|(?!\1).)*?)\1""", text):
        s = " ".join(m.group(2).split())
        if re.search(r"[A-Za-z]{2}", s):
            yield line_of(text, m.start(2)), "body", s


def words(s):
    return re.findall(r"[A-Za-z][A-Za-z'’.-]*", s)


def sentences(s):
    parts = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9£])", s)
    return [p for p in parts if p.strip()]


def check_string(path, line, kind, s, allow):
    out = []

    def add(rule, sev, msg):
        out.append(dict(file=path, line=line, rule=rule, severity=sev, point="4", text=s[:90], message=msg))

    s = s.replace("&amp;", "&")
    low = s.lower()
    for w, alt in AVOID.items():
        if re.search(rf"\b{re.escape(w)}(?:s|d|ed|ing|es)?\b", low):
            add("word-to-avoid", "warn", f'"{w}" is on the GOV.UK words-to-avoid list. Try: {alt}.')
    for w, alt in CHECK.items():
        if re.search(rf"\b{re.escape(w)}(?:s|d|ed|ing|es)?\b", low):
            add("word-to-check", "info", f'"{w}" may be on the GOV.UK words-to-avoid list. The guide allows exceptions. Try: {alt}.')
    for p, alt in PHRASES.items():
        if p in low:
            add("phrase-to-avoid", "warn", f'"{p}": use {alt}.')
    if re.search(r"\bplease\b", low):
        add("please", "warn", 'No need to say "please" or "please note".')
    if re.search(r"(?<![&\w])&(?![\w#]+;)(?=\s)", s):
        add("ampersand", "warn", 'Use "and", not "&".')
    if re.search(r"(?<!\w)(?:e\.g\.?|i\.e\.?|eg|ie)(?![\w])", low):
        add("eg-ie", "warn", 'Avoid "eg" and "ie". Use "for example", "such as", "like" or "including", and "meaning" or "that is".')
    if re.search(r"\betc\b\.?", low):
        add("etc", "info", 'Avoid "etc". Never use it at the end of a list introduced by "for example", "such as" or "including".')
    if (re.search(r"\b\d{1,2}(?::\d{2})?\s*(?:am|pm)\s*[-–—]\s*\d", low) or re.search(r"\d\s*[-–—]\s*\d{1,2}(?::\d{2})?\s*(?:am|pm)\b", low)
            or re.search(r"\b(?:19|20)\d{2}\s*[-–—]\s*(?:\d{2}|\d{4})\b", s)
            or re.search(r"\b(?:mon|tues|wednes|thurs|fri|satur|sun)day\s*[-–—]\s*(?:mon|tues|wednes|thurs|fri|satur|sun)day\b", low)):
        add("range-dash", "warn", 'Use "to" in date, time and day ranges, not a hyphen or dash (for example "10am to 11am", "2011 to 2012", "Monday to Friday").')
    if re.search(rf"\b\d{{1,2}}(?:st|nd|rd|th)\s+(?:of\s+)?(?:{MONTHS})\b|\b(?:{MONTHS})\s+\d{{1,2}}(?:st|nd|rd|th)\b", s):
        add("ordinal-date", "warn", 'No ordinals in dates: "2 June", not "2nd June".')
    if re.search(r"£\d[\d,]*\.00\b", s):
        add("money-decimals", "warn", 'Leave off .00: "£75", not "£75.00". Keep decimals only when pence are included.')
    if re.search(r"\b(?:can't|don't|won't|isn't|aren't|doesn't|didn't|couldn't|shouldn't|wouldn't|haven't|hasn't)\b", low.replace("’", "'")):
        add("negative-contraction", "info", 'The style guide says to avoid negative contractions: "cannot", not "can\'t". Error messages in the Design System use "do not".')
    ws = words(s)
    caps = [w for w in ws if w.isupper() and len(w) >= 3 and w not in ACRONYMS and w not in allow]
    if len(caps) >= 2 or (len(s) >= 12 and s.upper() == s and re.search(r"[A-Z]{4}", s) and not set(ws) <= ACRONYMS):
        add("block-capitals", "warn", "Do not use block capitals. They are hard to read. Use sentence case.")
    if kind in {"heading", "button", "link"} and len(ws) >= 3:
        rest = [w for w in ws[1:] if w[0].isupper() and w not in PROPER and w not in ACRONYMS and w not in allow and not w.isupper()]
        if len(rest) >= 2:
            add("sentence-case", "warn", f"Use sentence case, even in headings, buttons and titles. Capitalised mid-text: {', '.join(rest[:4])}. Add proper nouns with --allow.")
    if kind == "button" and low.strip(" .") in BAD_BUTTONS:
        add("button-label", "warn", "Button label does not name the action. Use Continue, Save and continue, Confirm and send, Apply now.")
    if kind == "link" and low.strip(" .") in BAD_LINKS:
        add("link-text", "warn", "Link text makes no sense out of context. Say where it goes or what it does.")
    if kind == "link" and low.startswith("click"):
        add("link-text", "warn", 'Do not start link text with "click". Describe the destination.')
    if kind in {"body", "heading"}:
        for sent in sentences(s):
            n = len(words(sent))
            if n > 25:
                out.append(dict(file=path, line=line, rule="long-sentence", severity="warn", point="4", text=sent[:90],
                                message=f"{n} words in one sentence. The style guide says to check any sentence over 25 words and see if it can be split."))
        if re.search(r"\b(?:is|are|was|were|been|being)\s+(?:\w+ed|given|made|taken|sent|shown|done|known|seen|held|kept|told|found|chosen|written)\b", low):
            add("passive", "info", "Possible passive voice. Plain English prefers the active voice unless the doer is unknown or unimportant. Not checked against the style guide.")
    return out


def syllables(word):
    w = re.sub(r"[^a-z]", "", word.lower())
    if not w:
        return 0
    n = len(re.findall(r"[aeiouy]+", w))
    if w.endswith("e") and n > 1 and not w.endswith("le"):
        n -= 1
    return max(n, 1)


def readability(texts):
    body = " ".join(texts)
    sents = [x for x in re.split(r"[.!?]+\s", body) if len(words(x)) >= 3]
    ws = words(body)
    if len(sents) < 3 or len(ws) < 30:
        return None
    syl = sum(syllables(w) for w in ws)
    wps = len(ws) / len(sents)
    fre = 206.835 - 1.015 * wps - 84.6 * (syl / len(ws))
    return dict(words=len(ws), sentences=len(sents), words_per_sentence=round(wps, 1), flesch_reading_ease=round(fre, 1))


def walk(root):
    if os.path.isfile(root):
        yield root
        return
    for d, dirs, files in os.walk(root):
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS]
        for f in sorted(files):
            if os.path.splitext(f)[1] in EXTS:
                yield os.path.join(d, f)


def main(argv):
    args = argv[1:]
    if not args or args[0].startswith("--"):
        print(__doc__)
        return 2
    fmt = args[args.index("--format") + 1] if "--format" in args and args.index("--format") + 1 < len(args) else "text"
    strict = "--strict" in args
    allow = set()
    if "--allow" in args and args.index("--allow") + 1 < len(args):
        for item in args[args.index("--allow") + 1].split(","):
            allow.update(item.strip().split())
    findings, texts = [], []
    for p in walk(args[0]):
        try:
            with open(p, encoding="utf-8", errors="replace") as fh:
                text = fh.read()
        except OSError:
            continue
        seen = set()
        for line, kind, s in extract(p, text):
            if (line, s) in seen:
                continue
            seen.add((line, s))
            texts.append(s)
            findings.extend(check_string(p, line, kind, s, allow))
    order = {"warn": 0, "info": 1}
    findings.sort(key=lambda f: (order[f["severity"]], f["file"], f["line"]))
    counts = {s: sum(1 for f in findings if f["severity"] == s) for s in order}
    read = readability(texts)
    if fmt == "json":
        print(json.dumps({"counts": counts, "readability": read, "findings": findings}, indent=2))
    else:
        for f in findings:
            print(f"{f['severity'].upper():5} {f['file']}:{f['line']} [{f['rule']}] {f['message']}\n      \"{f['text']}\"")
        print(f"\n{counts['warn']} warn, {counts['info']} info across {len(texts)} strings")
        if read:
            print(f"Readability (information only): {read['words_per_sentence']} words per sentence, Flesch reading ease {read['flesch_reading_ease']}. "
                  "The style guide sets no target score. Higher is easier to read.")
        print("Heuristic check of the words only. It does not show the content meets user needs.")
    return 1 if strict and counts["warn"] else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
