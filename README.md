# Trail Tools

Planning and construction tools for trail projects. Built from real problems in trail work.

Designed and specified by Curtis Storm. Code written with AI assistance (Claude).

**Live site:** https://trail-tools-6dcaa.web.app/

## The tools

| Tool | What it does | Status |
| --- | --- | --- |
| [Trail Bridge Decking Calculator](tools/trail-bridge-decking/) | Plans the deck boards for a pedestrian or bike trail bridge: board size, gap, buy list, cuts, and a dimensioned plan | Testing |

Each tool has its own folder under [`tools/`](tools/) with a README.

## How it's built

- **Plain HTML, CSS, and JavaScript.** No build step.
- **One shared look.** Every page uses [`assets/css/trail.css`](assets/css/trail.css).
- **Hosted on Firebase Hosting** and embeddable on other sites with an iframe.
- **A private backend.** Features that need a server, such as emailing a PDF or
  counting usage, run as Firebase functions kept in a separate private repository.
- **Every change goes through a pull request**, so the history shows what changed and why.

## Repository layout

```
index.html            Landing page (lists every tool)
assets/css/trail.css  Shared theme: fonts, colors, cards, buttons, fields
assets/js/trail.js    Shared script: hides the header when embedded
tools/<tool-name>/    One folder per tool, with its own README
CONTRIBUTING.md       Rules for people and AI agents
firebase.json         Firebase Hosting settings
.github/workflows/    Automatic previews and publishing
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md).

## License

© 2026 Curtis Storm. All rights reserved. The code is shared so it can be read, not reused.
See [LICENSE](LICENSE).
