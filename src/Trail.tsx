// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useLayoutEffect, useRef, useState } from "react";
import { Popover } from "./Popover.js";
import { fitted, type Fitted } from "./fitted.js";

export interface TrailPart {
  id: string;
  label: string;
}

export interface TrailProps {
  /** From the root to where the person is. */
  parts: readonly TrailPart[];
  onSelect: (id: string) => void;
  ariaLabel: string;
  /** The name of the button that lists the parts there is no room for. */
  moreLabel: string;
}

const WHOLE: Fitted = { from: 0, to: 0, cut: 0 };

/**
 * The way to where a person is, as wide as it needs and there is room for. The last part is the last to be cut short. Parts
 * after the first give way to a button that lists them. One cut short shows whole while it is pointed at or has the focus.
 */
export function Trail({ parts, onSelect, ariaLabel, moreLabel }: TrailProps) {
  const [{ from, to, cut }, setFit] = useState(WHOLE);
  const nav = useRef<HTMLElement>(null);
  const ruler = useRef<HTMLSpanElement>(null);
  const names = JSON.stringify(parts.map((part) => part.label));
  useLayoutEffect(() => {
    const measure = () => {
      const [more, ...widths] = Array.from(ruler.current!.children, (part) => part.getBoundingClientRect().width);
      const next = fitted(widths, more, nav.current!.getBoundingClientRect().width);
      setFit((fit) => (fit.from === next.from && fit.to === next.to && fit.cut === next.cut ? fit : next));
    };
    measure();
    // The ruler changes by itself once a font has loaded.
    const seen = new ResizeObserver(measure);
    seen.observe(nav.current!);
    seen.observe(ruler.current!);
    return () => seen.disconnect();
  }, [names]);

  const hidden = parts.slice(from, to);
  const shown = (part: TrailPart, i: number) => (
    <li key={part.id} className="lm-trail__part" {...(cut && i === to ? { "data-cut": "", style: { width: cut } } : {})}>
      <button type="button" className="lm-trail__to lm-bed" aria-current={i === parts.length - 1 ? "location" : undefined} onClick={() => onSelect(part.id)}>
        <span className="lm-trail__name">{part.label}</span>
      </button>
    </li>
  );
  return (
    <nav ref={nav} className="lm-trail" aria-label={ariaLabel}>
      <span className="lm-trail__room" aria-hidden="true">
        <span ref={ruler} className="lm-trail__ruler">
          {["\u2026", ...parts.map((part) => part.label)].map((name, i) => (
            <span key={i} className="lm-trail__part">
              <span className="lm-trail__to">{name}</span>
            </span>
          ))}
        </span>
      </span>
      <ol className="lm-trail__parts">
        {parts.slice(0, from).map(shown)}
        {hidden.length > 0 && (
          <li className="lm-trail__part">
            <Popover label={"\u2026"} ariaLabel={moreLabel} trigger="lm-trail__to lm-bed">
              {(close) => (
                <ol className="lm-trail__hidden">
                  {hidden.map((part) => (
                    <li key={part.id}>
                      <button type="button" className="lm-trail__row lm-bed lm-bed--row" onClick={() => (close(), onSelect(part.id))}>
                        {part.label}
                      </button>
                    </li>
                  ))}
                </ol>
              )}
            </Popover>
          </li>
        )}
        {parts.slice(to).map((part, i) => shown(part, to + i))}
      </ol>
    </nav>
  );
}
