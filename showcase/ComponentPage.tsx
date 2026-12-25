// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { Fragment, useState } from "react";
import { Button } from "@lumen/core";
import type { Page } from "./pages.js";

/** Words with what stands between backticks set as code. */
export function Said({ children }: { children: string }) {
  return children.split("`").map((part, at) => (at % 2 ? <code key={at}>{part}</code> : <Fragment key={at}>{part}</Fragment>));
}

function Code({ of, children }: { of: string; children: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => void navigator.clipboard.writeText(children).then(() => setCopied(true));
  return (
    <div className="code" onMouseLeave={() => setCopied(false)} onBlur={() => setCopied(false)}>
      <pre>{children}</pre>
      <Button size="sm" className="code__copy" aria-label={`${copied ? "Copied" : "Copy"}: ${of}`} onClick={copy}>
        {copied ? "Copied" : "Copy"}
      </Button>
    </div>
  );
}

function Props({ of }: { of: Page["offers"][number] }) {
  return (
    <section className="part">
      <h2>{of.name}</h2>
      <p className="says">
        <Said>{of.says}</Said>
      </p>
      {of.props.length > 0 && (
        <table className="props">
          <tbody>
            {of.props.map(({ name, type, optional, says }) => (
              <tr key={name}>
                <th scope="row">
                  <code>
                    {name}
                    {optional && "?"}
                  </code>
                </th>
                <td>
                  <code>{type}</code>
                </td>
                <td>
                  <Said>{says}</Said>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {of.rest && <p className="says">And every attribute of the element it draws.</p>}
    </section>
  );
}

export function ComponentPage({ page }: { page: Page }) {
  return (
    <>
      {page.examples.map(({ name, title, says, code, onPicture, Drawn }) => (
        <section key={name} className="part">
          <h2>{title}</h2>
          <p className="says">
            <Said>{says}</Said>
          </p>
          <div className={onPicture ? "stage stage--picture" : "stage"}>
            <Drawn />
          </div>
          <Code of={title}>{code}</Code>
        </section>
      ))}
      {page.offers.map((of) => (
        <Props key={of.name} of={of} />
      ))}
    </>
  );
}
