# Tool template

> Copy this folder to `tools/<tool-name>/` to start a new tool, then replace every section below.
> Keep the headings: every tool README has the same four parts.

**Live tool:** https://trail-tools-6dcaa.web.app/tools/_template/

![Screenshot of the tool](screenshot.png)
<!-- Save a screenshot as screenshot.png in this folder. About 1200 px wide is plenty. -->

## The problem

What trail-work problem does this tool solve, and who has it? One short paragraph in plain language.

## How to use it

Two or three steps. Mention any data the tool reads from `data/`.

## How it was built with AI

Which AI tools helped (for example Claude, or a local agent), what you asked them to do,
and what you changed or decided yourself. Link the pull request(s) where it was built.

## Embed it

```html
<iframe src="https://trail-tools-6dcaa.web.app/tools/_template/"
        width="100%" height="600" style="border:0" loading="lazy"
        title="Tool template"></iframe>
```

## Data

| File | Format | What it holds |
| --- | --- | --- |
| `data/example.geojson` | GeoJSON | Example trail segments with name, status, and length in miles |

---

Designed and specified by Curtis Storm. Code written with AI assistance (Claude).
