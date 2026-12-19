# Contributing

These rules apply to everyone who changes this repo: people and AI agents
(Claude, local agents in tmux, or anything else). `AGENTS.md` and `CLAUDE.md`
point here, so keep every rule in this one file.

## 1. Every change goes through a branch and a pull request

- Never commit straight to `main`. Merging into `main` publishes the live site.
- Make a branch for each change, named for what it does, for example
  `fix-gap-rounding`. AI agents may use their own prefix,
  such as `claude/...`.
- Open a pull request (PR) into `main`. Say what changed and why. Add a
  screenshot when anything visible changed.
- Keep a PR to one idea: one new tool, one fix, or one style change.
- Every PR gets its own preview link, posted on the PR by the Firebase bot. Test the
  newest preview link before merging. The live site does not change until the merge.
- For a bigger version made of several PRs, merge the pieces into a `next` branch
  first, test its preview, then merge `next` into `main` in one PR.
- The repo owner reviews and merges. Agents do not merge their own PRs.

## 2. One folder per tool

Every tool lives in its own folder under `tools/`, named in lowercase with
hyphens, for example `tools/trail-bridge-decking/`.

```
tools/trail-bridge-decking/
  index.html       The tool page (the live link points here)
  app.js           The tool's JavaScript
  style.css        Styles for this tool only (optional)
  data/            The tool's data files (optional)
  vendor/          Pinned copies of libraries, with their licenses (optional)
  screenshot.png   Used by the README
  README.md        See section 4
```

A tool never reaches into another tool's folder. Code that two or more tools
need goes in `assets/`.

When a tool is added, also:

- add a card for it in the Tools section of `index.html` (real tools only, no
  placeholder cards for ideas), and
- add a row for it in the tools table in the root `README.md`.

## 3. Data files

- Keep data in the tool's `data/` folder, as CSV (with a header row) or JSON.
  Use lowercase file names with hyphens.
- Never commit private information: no names, phone numbers, emails, or
  locations that a landowner or agency asked to keep private.
- Keep files small enough to load fast in a browser (aim for under 5 MB).

## 4. Every tool has a README

Each tool's `README.md` covers:

1. **The problem**: what trail-work problem it solves, in plain language.
2. **A screenshot**: `screenshot.png` in the tool folder.
3. **The live link**: `https://trail-tools-6dcaa.web.app/tools/<tool-name>/`
4. **How to use it**: the main steps.
5. **Embedding**: the iframe snippet.

End every tool README with this credit line (not shown on the tool pages):
"Designed and specified by Curtis Storm. Code written with AI assistance (Claude)."

## 5. Shared style

- Every page links `assets/css/trail.css` and `assets/js/trail.js`.
- Use the CSS variables in `trail.css` (for example `var(--color-forest)`)
  rather than new colors or fonts. If the set needs a new color, add it to
  `trail.css` in its own PR.
- Use the shared pieces: `.site-header`, `.container`, `.panel`, `.card`,
  `.tag`, `.button`, `.field`, `.field-label`. These are classes, not element
  rules, so a tool's own buttons and inputs keep their own styling.
- Pages must work inside an iframe on another site (for example a WordPress page). `trail.js` hides the
  header and footer when embedded. Test with `?embed=1` on the URL.
- Pages must work on a phone.

## 6. Tech choices

- Plain HTML, CSS, and JavaScript. No build step, so Firebase Hosting can serve the
  files as they are.
- A library is fine when it clearly earns its place. Copy a pinned version into
  the tool's `vendor/` folder with its license file, and say why in the PR.
- If a tool ever truly needs Node and a build step, discuss it in an issue first.
- Use relative links (`../../assets/...`) so pages work both locally and on the live site.
- No API keys or secrets in the repo. Everything here is public.
- Server code (Firebase functions, database rules) lives in the separate private
  repository, not here. Pages talk to it only through its public web addresses.

## 7. Try a page on your computer

Pages that load data files need a small local web server, because browsers block
`fetch` from files opened directly. From the repo folder, run one of these:

```sh
python3 -m http.server 8000
# or
npx serve .
```

Then open http://localhost:8000 in a browser.

## 8. Publishing

- `firebase.json` holds the Firebase Hosting settings. Files named `*.md`, dot-files,
  and `LICENSE` are not published.
- `.github/workflows/firebase-hosting-pull-request.yml` builds the preview link for each PR.
- `.github/workflows/firebase-hosting-merge.yml` publishes `main` to the live site.
- HTML, JavaScript and CSS are served with `Cache-Control: no-cache`, so browsers
  check for a newer version on every visit.
- The deploy key is the GitHub secret `FIREBASE_SERVICE_ACCOUNT_TRAIL_TOOLS`. Only the
  repo owner manages it. Never print it, copy it, or move it into a file.
- To undo a bad release, roll back to the previous version in the Firebase console
  under Hosting, then fix the problem in a new PR.

## 9. Commit messages

- Start with a short summary in the present tense, for example
  `Add decking calculator page` or `Fix gap rounding`.
- Add a body when the reason for the change is not obvious from the summary.
