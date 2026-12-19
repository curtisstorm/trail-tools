# Trail Bridge Decking Calculator

Plans the cross-decking for a pedestrian or bicycle trail bridge.

## The problem

Deck boards on a trail bridge need an even gap that suits the trail use. A gap
that is too wide catches wheels and canes. A gap that is too tight holds water
and debris. Working out the board size, the gap, how many boards to buy and how
to cut them usually takes a tape measure, a calculator and a few tries. Small
math errors show up at the end of the bridge as a last gap that doesn't match.

The calculator does that math. It gives one even gap within the range for the
trail use, the boards to buy, the cuts to make and a dimensioned deck plan.

![The calculator with a 16' x 4' bridge](screenshot.png)

## Live link

https://trail-tools-6dcaa.web.app/tools/trail-bridge-decking/

## How to use it

1. Pick the trail use. It sets the gap range.
2. Pick store-bought (nominal) or sawmill (full-sawn) lumber.
3. Enter the bridge length and width.
4. Choose **Fewest cuts**, or pick the board width yourself.
5. Press **Calculate**.

The results show notes on the board size and gap, the deck plan (top and side
views), the deck specifications, a buy list, cut instructions, install steps
and a table comparing every board size for that bridge.

The calculator is a planning aid only. It does not design stringers or check
loads. Have a qualified person design the bridge structure.

## Embedding

```html
<iframe
  src="https://trail-tools-6dcaa.web.app/tools/trail-bridge-decking/"
  title="Trail Bridge Decking Calculator"
  style="width: 100%; height: 2400px; border: 0"
  loading="lazy"></iframe>
```

Inside an iframe the site header is hidden.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The page |
| `template.html` | The page layout, with `{{ value }}` holes filled in from `app.js` |
| `app.js` | Inputs, calculations and drawing values |
| `template.js` | Reads `template.html` and renders it with Preact |
| `usage.js` | Anonymous usage log (see below) |
| `style.css` | Styles for this tool |
| `appcheck.js` | Bot check for the email form (Firebase App Check with reCAPTCHA Enterprise) |
| `vendor/` | Preact 10.29.8 (MIT license); Firebase JS SDK 13.5.1 app and App Check, bundled into one file (Apache-2.0) |

## Usage log

The live calculator records each calculation in the Trail Tools database: the
inputs, the results, the date, a random code for the page visit, a bridge
number within that visit, the device type (phone, tablet or desktop) and
whether the page is embedded in another site. It records no names, email
addresses, IP addresses or cookies. Local copies and pull request previews do
not record anything.

When a plan is emailed, the log adds a "pdf" record, and a "signup" record if
the person asked to join the email list. These records hold the same inputs and
results, never the email address.

## Email this plan

The form under the results sends a PDF of the plan, plus top and side view
images in color and in black and white. The private trail-tools-server repo
holds the email function. It opens this page with `?print=1` and the
person's settings, which shows the drawings and results in print layout, then
saves the PDF and images. Print mode does not record usage.

Designed and specified by Curtis Storm. Code written with AI assistance (Claude).
