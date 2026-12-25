// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState, type CSSProperties, type ReactNode } from "react";
import { Button } from "@lumen/core";
import { Said } from "./ComponentPage.js";
import { GROUPS, isColour, starting, type Token } from "./tokens.js";

function Named({ token }: { token: Token }) {
  return (
    <span className="token">
      <code>{token.name}</code>
      <span className="token__value">{token.value}</span>
    </span>
  );
}

function Values({ tokens, sample }: { tokens: Token[]; sample: (value: string, token: Token) => ReactNode }) {
  return (
    <div className="values">
      {tokens.map((token) => (
        <div key={token.name} className="value">
          <span className="value__sample">{sample(`var(${token.name})`, token)}</span>
          <Named token={token} />
        </div>
      ))}
    </div>
  );
}

function Part({ title, says, children }: { title: string; says?: string; children: ReactNode }) {
  return (
    <section className="part">
      <h2>{title}</h2>
      {says && (
        <p className="says">
          <Said>{says}</Said>
        </p>
      )}
      {children}
    </section>
  );
}

function Colours() {
  const groups = GROUPS.map((group) => ({ ...group, tokens: group.tokens.filter(isColour) })).filter((group) => group.tokens.length);
  return groups.map(({ says, tokens }) => {
    const [title, ...rest] = says.split(/[:,] /);
    return (
      <Part key={says} title={title[0].toUpperCase() + title.slice(1)} says={rest.join(", ")}>
        <Values tokens={tokens} sample={(value) => <i className="swatch" style={{ "--swatch": value } as CSSProperties} />} />
      </Part>
    );
  });
}

function Type() {
  return (
    <>
      <Part title="Sizes">
        <Values tokens={starting("text-")} sample={(fontSize) => <span style={{ fontSize }}>Winter coat</span>} />
      </Part>
      <Part title="Weights">
        <Values tokens={starting("weight-")} sample={(value) => <span style={{ fontWeight: value as CSSProperties["fontWeight"], fontSize: "var(--lm-text-md)" }}>Winter coat</span>} />
      </Part>
      <Part title="Faces">
        <Values tokens={starting("font-")} sample={(fontFamily) => <span style={{ fontFamily, fontSize: "var(--lm-text-md)" }}>Winter coat 0123</span>} />
      </Part>
    </>
  );
}

function Shape() {
  return (
    <>
      <Part title="The bed" says="What can be pressed leans; its words stay upright. A row of a list stands straight.">
        <div className="stage">
          <button type="button" className="lm-bed bed">
            Leans
          </button>
          <button type="button" className="lm-bed lm-bed--row bed">
            A row
          </button>
        </div>
      </Part>
      <Part title="Corners">
        <Values tokens={starting("radius-")} sample={(borderRadius) => <i className="shape" style={{ borderRadius }} />} />
      </Part>
      <Part title="Spaces">
        <Values tokens={starting("sp-", "gutter")} sample={(width) => <i className="space" style={{ width }} />} />
      </Part>
      <Part title="Heights">
        <Values tokens={starting("control-h")} sample={(height) => <i className="shape" style={{ height }} />} />
      </Part>
    </>
  );
}

function Glass() {
  return (
    <>
      <Part title="Glass" says="What floats over the page: a rail, a bar, a panel, a popover. Never glass inside glass.">
        <div className="stage stage--picture">
          <div className="lm-glass sheet">A sheet of glass</div>
        </div>
      </Part>
      <Part title="On a picture" says="`lm-on-media` turns the text, states and lines under it white, the one colour that reads over any picture.">
        <div className="stage stage--picture lm-on-media">
          <span className="over">
            <b>Winter coat</b>
            <span className="over__dim">Worn since Tuesday</span>
          </span>
        </div>
      </Part>
      <Part title="Shadows">
        <Values tokens={starting("shadow-")} sample={(boxShadow) => <i className="shape" style={{ boxShadow }} />} />
      </Part>
    </>
  );
}

function Motion() {
  const [moved, setMoved] = useState(false);
  return (
    <Part title="Easings and times" says="Under less motion each takes an instant.">
      <Button className="start" onClick={() => setMoved(!moved)}>
        Move them
      </Button>
      <Values
        tokens={starting("dur-", "ease")}
        sample={(value, { name }) => <i className="mover" data-moved={moved || undefined} style={(name.includes("ease") ? { transitionTimingFunction: value, transitionDuration: "600ms" } : { transitionDuration: value }) as CSSProperties} />}
      />
    </Part>
  );
}

/** The pages of the look, each read from `tokens.css`. */
export const LOOK = [
  { id: "colours", title: "Colours", Drawn: Colours },
  { id: "type", title: "Type", Drawn: Type },
  { id: "shape", title: "Shape", Drawn: Shape },
  { id: "glass", title: "Glass and depth", Drawn: Glass },
  { id: "motion", title: "Motion", Drawn: Motion },
];
