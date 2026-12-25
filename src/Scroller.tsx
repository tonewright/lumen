// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useRef, type HTMLAttributes, type RefObject } from "react";
import { classes } from "./classes.js";
import { useElasticOverscroll } from "./useElasticOverscroll.js";
import { useOverlayScroll } from "./useOverlayScroll.js";

/** A scrolling region that draws its own thumb over the content, so it takes no room and moves nothing. */
export function Scroller({ children, className, scrollerRef, onScroll, ...rest }: HTMLAttributes<HTMLDivElement> & { scrollerRef?: RefObject<HTMLDivElement | null> }) {
  const own = useRef<HTMLDivElement | null>(null);
  const scroller = scrollerRef ?? own;
  const rail = useRef<HTMLDivElement | null>(null);
  const { thumb, scrolled, grab } = useOverlayScroll(scroller);
  useElasticOverscroll(scroller, rail);

  return (
    <div
      {...rest}
      ref={scroller}
      onScroll={(e) => {
        scrolled();
        onScroll?.(e);
      }}
      className={classes("lm-scroller", className)}
    >
      <div className="lm-scroller__rail" ref={rail} aria-hidden="true">
        <div className="lm-scroller__thumb" ref={thumb} onPointerDown={grab} />
      </div>
      {children}
    </div>
  );
}
