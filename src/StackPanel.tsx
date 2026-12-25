// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { ReactNode } from "react";
import { BarButton } from "./Bar.js";
import { IconEye, IconEyeOff } from "./glyph.js";
import { Panel, type PageHead } from "./Panel.js";

/** A thing of a stack. */
export type StackItem = {
  id: string;
  thumb: ReactNode;
  name: ReactNode;
  meta?: ReactNode;
  /** Where it is limited to, on a tag after its name. */
  mark?: ReactNode;
  shown: boolean;
  /** False for one whose showing cannot be changed. */
  hides?: boolean;
};

export interface StackPanelProps {
  title: string;
  /** Top first. */
  items: readonly StackItem[];
  chosen: string | null;
  onChoose: (id: string) => void;
  /** A double click on an item. */
  onOpen: (id: string) => void;
  onShow: (id: string, shown: boolean) => void;
  /** On a line under the chosen item. */
  chosenLine?: ReactNode;
  /** What lies under them all, never edited. */
  floor: { icon: ReactNode; label: ReactNode; hint?: ReactNode; title?: string };
  actions?: ReactNode;
  /** One item open in the panel's place. */
  detail?: { name: ReactNode; back: PageHead["back"]; body: ReactNode } | null;
  folded: boolean;
  onFold: (folded: boolean) => void;
  labels: { fold: string; unfold: string; hide: string; show: string };
  className?: string;
}

/** Things laid over each other on a floor, in a floating panel: each shown or hidden, one chosen, one opened. */
export function StackPanel({ title, items, chosen, onChoose, onOpen, onShow, chosenLine, floor, actions, detail, folded, onFold, labels, className }: StackPanelProps) {
  return (
    <Panel className={className} label={title} head={detail ? { title: detail.name, back: detail.back } : { title, count: items.length, actions }} fold={{ folded, onFold, labels }}>
      {detail ? (
        <div className="lm-stack__detail">{detail.body}</div>
      ) : (
        <ul className="lm-stack">
          {items.map((item) => {
            const on = item.id === chosen;
            return (
              <li key={item.id} className="lm-stack__row" data-chosen={on || undefined} data-off={!item.shown || undefined}>
                <div className="lm-stack__line">
                  <button type="button" className="lm-stack__pick" aria-current={on || undefined} onClick={() => onChoose(item.id)} onDoubleClick={() => onOpen(item.id)}>
                    <span className="lm-stack__thumb">{item.thumb}</span>
                    <span className="lm-stack__words">
                      <span className="lm-stack__name">{item.name}</span>
                      {item.meta && <span className="lm-stack__meta">{item.meta}</span>}
                    </span>
                  </button>
                  {item.mark && <span className="lm-stack__mark">{item.mark}</span>}
                  <BarButton label={item.shown ? labels.hide : labels.show} disabled={item.hides === false} onClick={() => onShow(item.id, !item.shown)}>
                    {item.shown ? <IconEye size={17} /> : <IconEyeOff size={17} />}
                  </BarButton>
                </div>
                {on && chosenLine && <div className="lm-stack__chosen">{chosenLine}</div>}
              </li>
            );
          })}
          <li className="lm-stack__divider" role="separator" />
          <li className="lm-stack__floor" title={floor.title}>
            <span className="lm-stack__lock">{floor.icon}</span>
            <span className="lm-stack__floorname">{floor.label}</span>
            {floor.hint && <span className="lm-stack__hint">{floor.hint}</span>}
          </li>
        </ul>
      )}
    </Panel>
  );
}
