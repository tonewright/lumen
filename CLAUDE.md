# Working in Lumen

**Status:** built, 2026-12-29. The rules of this repository, for people and agents alike.

Lumen is the design system of every app in the Overtone family: one look, and the controls drawn in it. Timbre, Folio and
Overtone's overlay wear it today, and the next app of the family starts from it. A choice that none of them needs is not
made here.

## Start with the subject

1. Look at the working tree, and leave what somebody else changed there alone.
2. Search [DECISIONS.md](DECISIONS.md) for the subject and read the docs it names. What the look is and where each value
   goes is [LOOK](docs/LOOK.md); whether a change is Lumen's at all is [BOUNDARIES](docs/BOUNDARIES.md).
3. Find the component or the token that already does what you need, and its tests.

## What Lumen is held to

- **It is worn, or it goes.** A component, a prop, a class and a token are here because an app of the family uses
  them today. One that loses its last user goes in the change that notices.
- **One look.** No second theme, brand or setting of one, until an app ships it.
- **A colour is said once**, in `styles/tokens.css`, by what it is for. Every app reads it from there, which is
  what keeps them one look.
- **The keyboard and a screen reader get what the mouse gets.** Behaviour is React Aria's where it has the control: a
  roving focus or a focus trap written here is one to maintain here.
- **A person who asked for less gets less.** Every movement and every blur answers the root's two attributes.
- **Drawing is cheap.** One blur, on what floats, as each blurred element is a layer of its own to composite. What moves
  while a page scrolls is written to the DOM, never rendered.

## Rules

- **`lm-` before every class and `--lm-` before every property**, so none meets a user's own.
- **A control's ground is its bed**, stated as `--lm-bed` and never as `background` (`styles/bed.css`).
- **A value that follows from another is computed from it**, not typed.
- **Logical sides** (`inset-inline-start`), or a `physical:` comment on the line before that says why not.
- **Words come from the user**: a component that says anything takes it as a prop.
- **Dependencies are few.** What ships uses React, React Aria and Lucide. A new one says in its commit what it saves.
- **One subject, one implementation.** Find the existing one first. A replacement deletes the old one in the same change.
- **Small files.** A file is one subject, at most 500 lines of code, tests included. None is called `util`, `common`,
  `helpers` or `misc`. No module cycles.
- **Few abstractions.** Write the plain thing, and cut an interface at the second example.
- **Fix the cause where it lives.** A mitigation is called one.
- **Comments are for what is offered**: one or two lines saying what it does, never restating its signature. Private
  code and tests carry none, but for a hazard the code cannot state: a browser's quirk, React Aria's, the cause of a past
  regression. History and reasons go in the commit message.
- **Every test earns its place.** One test a claim, named as the claim. Before adding one, find the test that covers it
  and extend that. None asserts a time it measured.
- **Every bug fixed leaves a case** that failed before it.
- **No run's output in the repository**: no log, no machine's path, no person's name.
- **Words**: plain, short, present tense, for a reader who has not seen the code.
- **Never run a formatter.** The code is hand-formatted.

[`test/styles.test.ts`](test/styles.test.ts) holds the styles to these, and [`checks`](checks) the files' size, licence,
names and imports, and the docs' status, length, links and index.

## Working

- One feature or one defect at a time, whole with its tests and docs. The checks it passes and its commit are
  [CONTRIBUTING](CONTRIBUTING.md)'s.
- Nothing here builds against an app, so a change of what is offered is tried in Timbre before it is released
  ([how](CONTRIBUTING.md#try-it-in-timbre)).
- What is offered has an example, which the showcase draws and prints ([how](CONTRIBUTING.md#show-it)).
- A change of how something looks is looked at, in the showcase and in Timbre's gallery, and its commit says what moved.
- A substantial change is reviewed for code, architecture and performance by somebody who did not write it, once a first
  diff works; a small one in place. Its commit names only the reviews that took place.
- Nothing is pushed, tagged or made public without the owner's word.

## Docs

- A **subject doc** says how one part works now, a **decision** records a choice and what it beat, a **record** is only
  added to. Each fact is stated once and linked from elsewhere; history is git's.
- A doc opens with `**Status:**`, one of built, partly built, design, superseded or record, a date and what it covers,
  under 300 characters. It has at most 24,000 characters of text outside code blocks and 200 lines, and one in `docs/`
  has a row in DECISIONS.
