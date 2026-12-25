// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { ReactNode } from "react";
import { rove, stopOf } from "./roving.js";

export interface LineTab<T extends string> {
  id: T;
  label: ReactNode;
  /** Its name, where the label says too little. */
  ariaLabel?: string;
  /** Whether it carries the mark of something in it to see. */
  marked?: boolean;
}

export interface LineTabsProps<T extends string> {
  tabs: readonly LineTab<T>[];
  /** None where nothing is chosen yet. */
  active: T | null;
  onSelect: (id: T) => void;
  ariaLabel: string;
}

/** One of a few lists or views, as words on a line, the chosen one underlined in `--lm-lit`, else the accent. */
export function LineTabs<T extends string>({ tabs, active, onSelect, ariaLabel }: LineTabsProps<T>) {
  const stop = stopOf(tabs.findIndex((tab) => tab.id === active));
  return (
    <div className="lm-linetabs" role="radiogroup" aria-label={ariaLabel}>
      {tabs.map((tab, i) => (
        <button
          key={tab.id}
          type="button"
          role="radio"
          aria-checked={tab.id === active}
          aria-label={tab.ariaLabel}
          tabIndex={i === stop ? 0 : -1}
          className="lm-linetabs__tab"
          onClick={() => onSelect(tab.id)}
          onKeyDown={(e) => rove(e, i, tabs.length, (next) => onSelect(tabs[next].id))}
        >
          {tab.label}
          {tab.marked && <i className="lm-linetabs__mark" aria-hidden="true" />}
        </button>
      ))}
    </div>
  );
}
