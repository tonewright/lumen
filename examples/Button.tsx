// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState } from "react";
import { Button, buttonClass } from "@lumen/core";
import { IconPlay, IconSearch } from "./icons.js";

/** One accent a surface: its primary action. Danger is for what cannot be undone, filled where a question asks whether to. */
export function Variants() {
  return (
    <>
      <Button variant="accent">Play</Button>
      <Button>Open folder</Button>
      <Button variant="quiet-accent">Worn</Button>
      <Button variant="danger">Delete</Button>
      <Button variant="danger-fill">Delete for good</Button>
      <Button disabled>Play</Button>
    </>
  );
}

/** A glyph goes before the label. One alone needs a name. */
export function WithGlyphs() {
  return (
    <>
      <Button leading={<IconPlay />}>Play</Button>
      <Button size="sm" leading={<IconSearch size={14} />}>
        Find
      </Button>
      <Button icon aria-label="Search">
        <IconSearch />
      </Button>
      <Button icon size="sm" aria-label="Search, small">
        <IconSearch size={14} />
      </Button>
    </>
  );
}

/** Given `on`, it is a toggle and is read out as one. */
export function Toggle() {
  const [on, setOn] = useState(true);
  return (
    <Button on={on} onClick={() => setOn(!on)}>
      Show hidden
    </Button>
  );
}

/** Standing on a picture it brings a ground of its own. */
export function OnPicture() {
  return (
    <>
      <Button variant="on-media" leading={<IconPlay />}>
        Play
      </Button>
      <Button variant="on-media" icon aria-label="Search the picture">
        <IconSearch />
      </Button>
      <Button variant="glass" icon aria-label="Search a light picture">
        <IconSearch />
      </Button>
    </>
  );
}

/** For an element that cannot be a button, the classes alone. */
export function AsLink() {
  return (
    <a className={buttonClass({ variant: "quiet-accent" })} href="#Button">
      Read more
    </a>
  );
}
