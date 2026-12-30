# The look

**Status:** built, 2026-12-25. What each part of the look says, the names it is built from, how a colour is changed and what a person may ask less of.

Every value is in [`styles/tokens.css`](../styles/tokens.css), grouped by what it is for. This is what they mean.

## What each thing says

| Seen | Says | From |
| :--- | :--- | :--- |
| Pale gold | has focus, is chosen, or is the surface's one primary action, and nothing else | `--lm-accent` and what follows from it |
| Green, amber, red | is running; look here, nothing broke; cannot be undone | `--lm-live`, `--lm-warn`, `--lm-danger` |
| One of six hues | this one, not that one: an outfit in a mix, the same in the manager and in the game | `--lm-series-1` to `-6` |
| A light along an edge | is chosen, is on, or is where a picture is cut | `data-lit`, `.lm-lit`, `--lm-lit-*` |
| Glass | floats over the page: a rail, a bar, a panel, a popover. Never glass inside glass | `.lm-glass`, `--lm-float-*` |
| A ground that leans | can be pressed | the bed |
| An upright ground | is a row of a list: a choice, a setting | the bed, `.lm-bed--row` |
| A hairline | two planes touch here. Distance separates everything else | `--lm-line` |

The gold is the game's own menus', as the overlay stands among them. Greys lean to blue: a neutral grey turns brown
beside warm artwork.

A docked panel shares the page surface. Set `dock` to `start` or `end` for the divider facing the canvas.
Set `--lm-panel-foot-h` on the layout to align its foot with the canvas controls. Use `PanelGroup` for
a collapsible section and `PanelItem` for a selection with separate actions.

Give a docked panel `resize` to drag its divider. Arrow keys move it eight pixels, or one with Shift.
Home and End choose the width limits. Enter or a double click restores the default. Escape cancels a drag.
The app sets the limits and receives the new width on release or each key press.

## The bed

A control's ground is a layer of its own behind the label, so the ground leans and the words stay upright. The slant is
6 degrees onto a 3px corner, and a label is kept clear of a leaning end by the slant's run over the control's height
(`--lm-bed-clear`, `--lm-bed-clear-sm`).

A control says what its ground is, never how it is drawn: `--lm-bed`, `--lm-bed-hover` and `--lm-bed-active`, with the
rest at the top of [`bed.css`](../styles/bed.css). A user's own part joins by wearing `.lm-bed`, and is then shaped and
ringed on focus with every other. Only a link or a button is lit under the pointer: any other bed states its own hover.

An `<input>` can hold no layer, so it goes inside a `.lm-field`.

## The light

`data-lit` on a bed lights its leading side and lays the chosen row's plate over whatever ground the bed has; to keep a
ground of its own under the light, state it as `--lm-bed-lit`. The light is `--lm-lit`, else the accent, and what is
inside takes it too, but for a capsule, which is always the accent. A part that is no bed wears `.lm-lit` and draws with
the words at the top of [`lit.css`](../styles/lit.css).

## On a picture

Only white reads over any picture. `.lm-on-media` on a surface turns the text, state
and line colours under it to the picture's, and what stands on it needs no variant. A button alone on a picture is
`variant="on-media"`, which brings its own tint, or `variant="glass"` where the picture may be light.

## For less

The page puts the person's answer, or the system's, on its root.

| Attribute | Does |
| :--- | :--- |
| `data-reduce-motion="on"` | every transition and animation takes an instant, and a scroller stops dead at its ends |
| `data-reduce-transparency="on"` | glass is an opaque surface and no blur is left; nothing changes size |

Where the system replaces the palette (Windows' contrast themes), grounds and shadows are gone, so glass gets an edge
and focus an outline.

## Change a colour

1. Change it in `tokens.css`, or add one there named for what it says. It is written as a hex, an `rgba()`, another
   token, a mix towards `transparent`, or a lighter step by `oklch(from …)`: the export reads no other form.
2. A colour that is read on another gets a row in `test/colours.test.ts`, which holds text to 4.5 to 1 on its ground
   and a mark to 3 to 1.
3. Release it, and Overtone takes it for Timbre and the overlay in one change ([CONTRIBUTING](../CONTRIBUTING.md#release)).

## Limits

- The overlay takes only colours, and not all: its sizes, its glass and its green and amber are written in Overtone, and
  differ from Timbre's today.
- The faces are Windows' own, named with what stands in for them elsewhere; none is shipped.
