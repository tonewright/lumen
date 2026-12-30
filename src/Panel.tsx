// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState, type HTMLAttributes, type ReactNode, type Ref } from "react";
import { Divider, type PanelResize } from "./PanelResize.js";
import { ChevronDown } from "lucide-react";
import { Button } from "./Button.js";
import { BarButton } from "./Bar.js";
import { classes } from "./classes.js";
import { glyph, IconChevronLeft, IconChevronRight } from "./glyph.js";
import { LineTabs, type LineTab } from "./LineTabs.js";

/** A panel's head as its title. */
export interface TitleHead {
  title: ReactNode;
  count?: ReactNode;
  actions?: ReactNode;
}

/** The head of a page opened in a panel, with the way back to what it opened from. */
export interface PageHead {
  title: ReactNode;
  /** A line under the title. */
  under?: ReactNode;
  back: { label: string; title?: string; onClick: () => void };
}

/** A panel's head as the tabs of its lists. */
export interface TabsHead<T extends string> {
  actions?: ReactNode;
  tabs: readonly (LineTab<T> & { count?: ReactNode })[];
  active: T;
  onSelect: (id: T) => void;
  ariaLabel: string;
}

/** How a panel folds to a bar with its name. */
export interface PanelFold {
  folded: boolean;
  onFold: (folded: boolean) => void;
  labels: { fold: string; unfold: string };
  /** The side of the window it folds towards, the right where none is given. */
  to?: "left" | "right";
}

export interface PanelProps<T extends string> extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Join the surrounding surface with a divider facing the content. */
  dock?: "start" | "end";
  /** For a docked panel. The host chooses the bounds and remembers the width. */
  resize?: PanelResize;
  head: TitleHead | PageHead | TabsHead<T>;
  /** Its name for a screen reader, where the head's own words are not text. */
  label?: string;
  /** What stays above what scrolls. */
  top?: ReactNode;
  foot?: ReactNode;
  /** What lies over the sheet's own corner: the grip that sizes it. */
  corner?: ReactNode;
  fold?: PanelFold;
  /** What the head hears, and the bar it folds to, where the host lets a person move it by them. */
  handle?: HTMLAttributes<HTMLElement>;
  ref?: Ref<HTMLElement>;
}

/** A floating or docked panel: a head that stays, a body that scrolls, a foot. */
export function Panel<T extends string = never>({ head, dock, resize, style, label = nameOf(head), top, foot, corner, fold, handle, ref, className, children, ...rest }: PanelProps<T>) {
  const [preview, show] = useState<number>();
  const size = dock && resize ? Math.min(resize.max, Math.max(resize.min, preview ?? resize.width)) : undefined;
  const surface = dock === "start" ? "lm-panel--start" : dock === "end" ? "lm-panel--end" : "lm-glass";
  const right = (fold?.to ?? "right") === "right";
  const Arrow = right === !fold?.folded ? IconChevronRight : IconChevronLeft;
  const turn = fold && (
    <BarButton label={fold.folded ? fold.labels.unfold : fold.labels.fold} onClick={() => fold.onFold(!fold.folded)}>
      <Arrow size={17} />
    </BarButton>
  );
  const held = { ...handle, "data-handle": handle ? "" : undefined };

  if (fold?.folded) {
    const { name, count } = headline(head);
    return (
      <div {...rest} style={style} {...held} ref={ref as Ref<HTMLDivElement>} role="toolbar" aria-label={label} className={classes("lm-toolbar", surface, "lm-panel--folded", className)}>
        <span className="lm-panel__name">
          {name}
          <Count>{count}</Count>
        </span>
        {turn}
      </div>
    );
  }

  const acts = ("actions" in head && head.actions) || turn ? (
    <span className="lm-panel__acts">
      {"actions" in head && head.actions}
      {turn}
    </span>
  ) : null;
  return (
    <section {...rest} ref={ref} className={classes("lm-panel", surface, className)} aria-label={label}
      style={size === undefined ? style : { ...style, inlineSize: size }}>
      {dock && resize && size !== undefined && resize.min < resize.max && (
        <Divider {...resize} dock={dock} width={size} preview={show} />
      )}
      {"tabs" in head ? (
        <header {...held} className="lm-panel__head lm-panel__head--tabs">
          <LineTabs
            ariaLabel={head.ariaLabel}
            active={head.active}
            onSelect={head.onSelect}
            tabs={head.tabs.map(({ count, label, ...tab }) => ({ ...tab, label: <span>{label}<Count>{count}</Count></span> }))}
          />
          {acts}
        </header>
      ) : (
        <header {...held} className={classes("lm-panel__head", "back" in head && "lm-panel__head--page")}>
          {"back" in head && (
            <BarButton {...head.back}>
              <IconChevronLeft size={17} />
            </BarButton>
          )}
          <h3 className="lm-panel__title">
            {head.title}
            {"count" in head && <Count>{head.count}</Count>}
            {"under" in head && said(head.under) && <span className="lm-panel__under">{head.under}</span>}
          </h3>
          {acts}
        </header>
      )}
      {top}
      <div className="lm-panel__body">{children}</div>
      {said(foot) && <footer className="lm-panel__foot lm-tnum">{foot}</footer>}
      {corner}
    </section>
  );
}

function Count({ children }: { children?: ReactNode }) {
  return said(children) ? <> <span className="lm-panel__count lm-tnum">{children}</span></> : null;
}

function headline<T extends string>(head: TitleHead | PageHead | TabsHead<T>): { name: ReactNode; count?: ReactNode } {
  if (!("tabs" in head)) return { name: head.title, count: "count" in head ? head.count : undefined };
  const tab = head.tabs.find((one) => one.id === head.active);
  return { name: tab?.label, count: tab?.count };
}

function nameOf<T extends string>(head: TitleHead | PageHead | TabsHead<T>): string | undefined {
  if ("tabs" in head) return head.ariaLabel;
  return typeof head.title === "string" ? head.title : undefined;
}

function said(node: ReactNode): boolean {
  return node != null && node !== false && node !== "";
}

const Down = glyph(ChevronDown);

/** A panel section, open initially. Folding leaves its controls mounted. */
export function PanelGroup({ title, count, children }: { title: string; count: ReactNode; children: ReactNode }) {
  return (
    <details className="lm-panelgroup" open>
      <summary className="lm-panelgroup__title lm-bed lm-bed--row">
        <Down className="lm-panelgroup__open" size={14} />
        <IconChevronRight className="lm-panelgroup__closed" size={14} />
        {title}
        <span className="lm-panelgroup__count lm-tnum">{count}</span>
      </summary>
      {children}
    </details>
  );
}

interface PanelItemProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
  meta: ReactNode;
  leading?: ReactNode;
  actions?: ReactNode;
}

/** A selectable row with a secondary value and independent actions. */
export function PanelItem({ label, selected, onSelect, meta, leading, actions }: PanelItemProps) {
  return (
    <div className="lm-panelitem lm-bed lm-bed--row" data-selected={selected || undefined}>
      <Button size="sm" className="lm-panelitem__pick lm-bed--row" leading={leading} aria-pressed={selected} onClick={onSelect}>
        {label}
      </Button>
      <span className="lm-panelitem__meta lm-tnum">{meta}</span>
      {actions}
    </div>
  );
}
