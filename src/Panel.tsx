// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { ReactNode } from "react";
import { BarButton } from "./Bar.js";
import { classes } from "./classes.js";
import { IconChevronLeft, IconChevronRight } from "./glyph.js";

export interface PanelProps {
  title: string;
  count: number;
  actions?: ReactNode;
  /** In the place of the title's row, while one thing of it is open. */
  head?: ReactNode;
  folded: boolean;
  onFold: (folded: boolean) => void;
  labels: { fold: string; unfold: string };
  className?: string;
  children: ReactNode;
}

/** A titled sheet of glass beside a canvas. It folds to a pill and never closes, as what it lists is still drawn. */
export function Panel({ title, count, actions, head, folded, onFold, labels, className, children }: PanelProps) {
  if (folded)
    return (
      <button type="button" className={classes("lm-panel", "lm-panel--folded", "lm-glass", className)} aria-label={labels.unfold} title={labels.unfold} onClick={() => onFold(false)}>
        <IconChevronLeft size={15} className="lm-panel__unfold" />
        <span className="lm-panel__title">{title}</span>
        <span className="lm-panel__count lm-tnum">{count}</span>
      </button>
    );
  return (
    <section className={classes("lm-panel", "lm-glass", className)} aria-label={title}>
      {head ? (
        <div className="lm-panel__headrow">{head}</div>
      ) : (
        <header className="lm-panel__head">
          <span className="lm-panel__title">{title}</span>
          <span className="lm-panel__count lm-tnum">{count}</span>
          <span className="lm-panel__gap" />
          {actions}
          <BarButton label={labels.fold} onClick={() => onFold(true)}>
            <IconChevronRight size={17} />
          </BarButton>
        </header>
      )}
      {children}
    </section>
  );
}
