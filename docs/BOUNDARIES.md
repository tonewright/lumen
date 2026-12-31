# What is Lumen's

**Status:** built, 2026-12-29. Who Lumen is for, what is its own and what an app's, what it dropped when it drew that line, and where its rules differ from its sister projects'.

## Who it is for

Every app of the Overtone family. Timbre and Folio wear its styles and React controls, and Overtone's overlay its
colours. The next app starts from the same.

Up to version 0.11 it served applications outside the family too, with four brands, a light theme and whatever each had
needed. Those pin versions of their own and take nothing from here now. At 0.12 it dropped what no app of the family
used: the brands and the light theme, and with them the seeds, ramps and derived layers that let a look be swapped;
dialogs, menus, lists, toasts, tooltips, a command palette, forms, tables, cards, tiles, a hero, a dock, title bars and
a wash of colour; justified rows; and the icons. One comes back when an app of the family wears it.

## Where a change belongs

| Change | Home |
| :--- | :--- |
| A colour, or what one says | Lumen |
| How a button, a field, a slider or a tool looks and behaves | Lumen |
| The slant, the corner, glass, the ring on focus | Lumen |
| A single choice from a dropdown (`Select`), a loading placeholder (`Skeleton`) and the way to a folder (`Trail`) | Lumen |
| Which options to show and the layout of a loading page | The app |
| A control that knows what a mod, a character or a switch is | Timbre |
| A control that knows what an archive, a folder or a plugin is | Folio |
| Panel heads, feet, folds, dock dividers, collapsible groups and selectable rows | Lumen |
| Where a panel stands, its width limits and the size it remembers | The app |
| Dialogs, menus, lists, tiles, the page's frame | The app, on Lumen's bed and tokens, as in Timbre's `src/design` |
| Which icons there are, and their names | The app, drawn by Lumen's `glyph` |
| Colours of one vocabulary: code, an element, a rarity | whoever has the vocabulary |
| How the overlay lays out, draws and animates | Overtone's overlay kit |
| Asking the system for less motion or transparency, keeping the answer | the user |

A part of one app moves here once a second app needs it, or once it is general enough that one would take it as it is. How
a control of Lumen's looks is changed here, never by a rule over it in an app. Nothing here is built against a user, and
nothing names one in code.

## What is offered

What `src/index.ts` exports, the colours by role, and of the styles:

- the tokens;
- classes for a user's own parts: `lm-bed`, `lm-bed--row`, `lm-lit`, `lm-field`, `lm-select`, `lm-well`, `lm-on-media`,
  `lm-glyph`, and `lm-unseen` for words a screen reader alone is told;
- `rove` and `stopOf`, for the keyboard of a radio group of a user's own;
- a component's classes, where the component itself does not fit: `lm-chip`, `lm-barbtn`, `lm-kbd`, `lm-switch`,
  `lm-choicelist`, and `lm-choice` and `lm-stack` with their parts.

Timbre also restyles parts inside components by their classes. That is allowed, as the two are changed together, and is
why a renamed class is a change Timbre must make.

## Beside its sister projects

Overtone and the repositories beside it (Forte, Stave, Clef, Tacet, Cadenza, Fundamental) share their rules with Lumen:
code, comments, tests, commits, docs, licence. What differs here, and why:

| Lumen | Because |
| :--- | :--- |
| TypeScript and CSS, built by `tsc` alone | the app bundles it; only types and plain modules are needed |
| A version and a tag, where the others are pinned by commit | the overlay's header names the version it was written from, which a test there holds to the one Timbre pins |
| Vitest, where Forte runs Node's own tests | components are tested in a document |
| No SOURCE | it did not start in Overtone |
