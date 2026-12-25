// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Switch } from "@lumen/core";
import "../styles/lumen.css";
import "./showcase.css";
import { ComponentPage } from "./ComponentPage.js";
import { LOOK } from "./Look.js";
import { PAGES } from "./pages.js";
import { Together } from "./Together.js";

const HOME = { id: "", title: "Together" };

const at = () => decodeURIComponent(location.hash.slice(1));

function Links({ title, pages, now }: { title?: string; pages: { id: string; title: string }[]; now: string }) {
  return (
    <div className="links">
      {title && <h2>{title}</h2>}
      {pages.map((page) => (
        <a key={page.id} className="lm-bed lm-bed--row link" href={`#${page.id}`} aria-current={page.id === now ? "page" : undefined}>
          {page.title}
        </a>
      ))}
    </div>
  );
}

function Less({ label, attribute, asked }: { label: string; attribute: string; asked: string }) {
  const [on, setOn] = useState(() => matchMedia(asked).matches);
  useEffect(() => document.documentElement.setAttribute(attribute, on ? "on" : "off"), [attribute, on]);
  return (
    <div className="less">
      {label}
      <Switch checked={on} onChange={setOn} label={label} />
    </div>
  );
}

function Showcase() {
  const [now, setNow] = useState(at);
  useEffect(() => {
    const moved = () => setNow(at());
    addEventListener("hashchange", moved);
    return () => removeEventListener("hashchange", moved);
  }, []);
  const look = LOOK.find(({ id }) => id === now);
  const page = PAGES.find(({ id }) => id === now);
  const title = (look ?? page ?? HOME).title;
  useEffect(() => {
    document.title = `${title} · Lumen`;
  }, [title]);

  return (
    <div className="frame">
      <nav className="side" aria-label="Pages of the showcase">
        <h1>Lumen</h1>
        <div className="side__pages">
          <Links pages={[HOME]} now={look || page ? now : HOME.id} />
          <Links title="The look" pages={LOOK} now={now} />
          <Links title="Components" pages={PAGES} now={now} />
        </div>
        <div className="side__foot">
          <Less label="Less motion" attribute="data-reduce-motion" asked="(prefers-reduced-motion: reduce)" />
          <Less label="Less transparency" attribute="data-reduce-transparency" asked="(prefers-reduced-transparency: reduce)" />
        </div>
      </nav>
      <main key={now} className="main">
        {look || page ? (
          <div className="page">
            <h1>{title}</h1>
            {look && <look.Drawn />}
            {page && <ComponentPage page={page} />}
          </div>
        ) : (
          <Together />
        )}
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<Showcase />);
