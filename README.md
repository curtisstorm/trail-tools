# Trail Tools

Small web tools for trail projects: maps, planners, and trackers that make trail
work easier to plan, explain, and share. Each tool is a single web page,
and each one is built with help from AI coding assistants.

**See them live:** https://curtisstorm.github.io/trail-tools/

## Why this exists

Trail building and maintenance involve a lot of planning: scheduling crews, tracking
progress, and showing people where the work is. These tools turn that information into
pages anyone can click through, and the repo history shows how each one was built with AI.

## The tools

| Tool | Type | What it does | Status |
| --- | --- | --- | --- |
| [Tool template](tools/_template/) | Template | The starting point every tool is copied from | Ready |
| Trail map | Map | Segments and work sites of a trail project | Planned |
| Work day planner | Planner | Crew, tools, and time for a work day | Planned |
| Project tracker | Tracker | Progress, volunteer hours, and miles built | Planned |

Each tool has its own folder under [`tools/`](tools/) with a README that covers the
problem it solves, a screenshot, the live link, and how it was built with AI.

## How it's built

- **Plain HTML, CSS, and JavaScript.** No build step, so every tool is easy to read and runs anywhere.
- **One shared look.** Every page uses [`assets/css/trail.css`](assets/css/trail.css).
- **Hosted on GitHub Pages** and embeddable on other sites with an iframe.
- **Open data formats.** Map and table data live next to each tool as GeoJSON or CSV.
- **Built with AI.** Tools are built with Claude and with local AI agents. Every change goes
  through a pull request, so the history shows what was asked, what the AI wrote, and what was kept.

## Repository layout

```
index.html            Landing page (lists every tool)
assets/css/trail.css  Shared theme: colors, type, cards, forms
assets/js/trail.js    Shared script: hides the header when embedded
tools/<tool-name>/    One folder per tool, with its own README
tools/_template/      Copy this to start a new tool
CONTRIBUTING.md       Rules for people and AI agents
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). It covers branches, folder layout, data formats,
and what every tool README needs.

## License

[MIT](LICENSE) © Curtis Storm
