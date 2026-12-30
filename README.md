<!--

**Status:** built, 2026-12-30. Try the showcase, install the React controls and share colours with a native overlay.

-->

<h1 align="center">Lumen</h1>

<p align="center">React controls and shared colours for Overtone apps.</p>

<p align="center">
  <a href="https://github.com/tonewright/lumen/actions/workflows/check.yml"><img src="https://github.com/tonewright/lumen/actions/workflows/check.yml/badge.svg?branch=main&amp;event=push" alt="Check Lumen"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/Node.js-22.18%2B-d9c08a?labelColor=161920" alt="Node.js 22.18 or later"></a>
  <a href="package.json"><img src="https://img.shields.io/badge/React-19-d9c08a?labelColor=161920" alt="React 19"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-GPL--3.0--or--later-d9c08a?labelColor=161920" alt="GPL-3.0-or-later"></a>
</p>

<p align="center">
  <a href="#try-it">Try it</a> ·
  <a href="#install">Install</a> ·
  <a href="#add-a-play-button">Play button</a> ·
  <a href="#share-colours">Colours</a> ·
  <a href="docs/LOOK.md">Design</a>
</p>

Give the **Play** button a pale gold background, use the same gold for keyboard focus
and carry that colour into a native overlay. Lumen provides one dark theme for
[Timbre](https://overtone.tools/) and [Folio](https://github.com/tonewright/folio).
Overtone’s in-game overlay uses the same colours.

![A paint page in Lumen: a rail of tools, a bar and a panel of layers, all glass, over a picture of mountains at dusk](docs/images/lumen.webp)

## Try it

With Node.js 22.18 or later, run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [the showcase](http://localhost:5273/). Select **Button** to try the variants
and copy the code for each one. Use **Tab** to move focus between controls.

## Install

In a React 19 application, install Lumen from Git and add Lucide for the icon example.
npm builds Lumen during installation. Pin a tag because the API can change before 1.0.

```sh
npm install "git+https://github.com/tonewright/lumen.git#v0.13.0" lucide-react
```

## Add a Play button

Use `accent` for the primary action on a surface. Pass the click handler from your app.
The icon is decorative, so the button’s text gives it an accessible name.

```tsx
import { Button, glyph } from "@lumen/core";
import "@lumen/core/styles.css";
import { Play } from "lucide-react";

const IconPlay = glyph(Play);

export function PlayButton({ onPlay }: { onPlay: () => void }) {
  return <Button variant="accent" leading={<IconPlay />} onClick={onPlay}>Play</Button>;
}
```

For an icon-only button, supply an `aria-label`. See [more button examples](examples/Button.tsx).

## Share colours

Use the export that fits your renderer. Lumen generates the colour files from
[the same tokens](styles/tokens.css) that style the React controls.

| Import | Use it for |
| :--- | :--- |
| `@lumen/core` | React controls and the `glyph` helper for icons |
| `@lumen/core/styles.css` | Component styles in the `lumen` cascade layer. Unlayered app styles take precedence. |
| `@lumen/core/colours.json` | Design tokens in the W3C format |
| `@lumen/core/colours.h` | C and C++ colour macros in `0xRRGGBBAA` format |

Your app reads the user’s preferences. Set `data-reduce-motion="on"` or
`data-reduce-transparency="on"` on the page root to apply them.

## Project

[Documentation](DECISIONS.md) · [Scope](docs/BOUNDARIES.md) · [Contributing](CONTRIBUTING.md) ·
[Working in Lumen](CLAUDE.md) · [Security](SECURITY.md) · [GPL-3.0-or-later](LICENSE)
