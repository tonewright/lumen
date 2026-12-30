# Contributing to Lumen

**Status:** built, 2026-12-25. The checks a change passes, how it is tried in Timbre, how it is committed and released.

Read [the rules](CLAUDE.md) and [what is whose](docs/BOUNDARIES.md), then search [the index](DECISIONS.md) for the
subject. Keep one change on a branch. For two at once use a worktree: `git worktree add -b <topic> ../lumen-<topic>`,
then `npm ci` in it.

## Checks

With Node 22.18 or later. While working, run the narrow test: `npx vitest run test/styles.test.ts`. Before a commit, all
of these:

```bash
npm run build
npm run check
npm test
```

[The workflow](.github/workflows/check.yml) runs them on Windows and Linux.

## Show it

`npm run dev` opens the showcase. A page is a file of `examples/`, named for the file of `src/` it shows, or for
the class where there is no component (`Field`):

- An example is a function the file exports, under one line that says what it shows. The page prints that function as it
  is written, after the constants of the file it reads, so it reads as a user would write it.
- One whose name starts with `OnPicture` is drawn over a picture.
- The props and what each says are read from the types and their comments in `src/`.

A new component needs its example, and every control in one needs a name: [`checks`](checks) refuses either missing. The
README's picture is the showcase's first page, taken again when a change shows on it.

## Try it in Timbre

Needed for a change of what is offered or of how anything looks. Timbre is in the Overtone repository; without access
to it, say in the pull request what a user must change, and a maintainer tries it. In a job there:

1. `npm pack` here, which builds first. A linked folder will not do: it brings a second copy of React's types.
2. In its `apps/timbre`, `npm install --no-save <the .tgz>` takes that in the tag's place and leaves `package.json` as
   it is. The packages must be the job's own: where `node_modules` is a link to the main checkout's, remove the link and
   run `npm ci` first.
3. `npx tsc --noEmit` says what the change breaks, and `/gallery.html` of `npm run dev` shows the rest. Vite keeps the
   old styles until `node_modules/.vite` is gone.

## Pull requests

Describe what changes in Timbre, the overlay or both. For visual changes, compare the showcase with
the gallery. Try changed controls with the keyboard alone, reduced motion and reduced transparency.
Mention any version or integration steps for Timbre.

## Commits

One commit holds one whole change with its tests and docs. Its subject is a Conventional Commit of at most 72
characters: `type(scope): what is now true`. The type is `feat`, `fix`, `perf`, `refactor`, `docs`, `test`, `build`,
`ci`, `chore` or `revert`; the scope is a component's or a doc's name, lowercased, and may be left out. Never `!`.

The body says the cause, what looks different, what Timbre must change to take it, and what was left out. Then the
trailers:

| Trailer | On |
| :--- | :--- |
| `Bumps` | a change that is released, with the version (`lumen <version>`) |
| `Issue`, `Regressed-by` | a change that answers one |
| `Reviewed` | every commit, last: the reviews that took place, and only those |

No attribution lines.

## Release

A release is a tag, which is what Timbre pins. In this order:

1. The change moves `version` in `package.json`: the middle number where Timbre must change a line of its own, the last
   where it need not. Its commit is finished, reviews and all, as the pin holds its hash.
2. With the owner's word it goes to `main`, then `git tag v<version>` and push the tag. The workflow fails where the tag
   is not the version.
3. Overtone takes it in one change: the tag in `apps/timbre/package.json`, `npm install` there for the lock, and
   `dist/colours.h` copied over the overlay's `lumen.h`. Tests there refuse one without the other.

## Licence

A contribution is under [GPL-3.0-or-later](LICENSE). Code moved from elsewhere keeps its notices, and its commit names
the project and revision.
