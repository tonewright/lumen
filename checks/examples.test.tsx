// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later
// @vitest-environment happy-dom

import type { ComponentType } from "react";
import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { examplesOf } from "../showcase/source.js";
import { offered } from "../tools/offered.ts";

const drawn = import.meta.glob<Record<string, ComponentType>>("../examples/*.tsx", { eager: true });
const written = import.meta.glob<string>("../examples/*.tsx", { eager: true, query: "?raw", import: "default" });
const file = (path: string) => path.slice("../examples/".length, -".tsx".length);
const offers = offered();

it("everything offered is shown on the page of its file", () => {
  const text = new Map(Object.entries(written).map(([path, source]) => [file(path), examplesOf(source).map((one) => one.code).join("\n")]));
  expect(offers.filter((one) => !one.part && !new RegExp(`\\b${one.name}\\b`).test(text.get(one.file) ?? "")).map((one) => `${one.file}: ${one.name}`)).toEqual([]);
});

it("every example has a line that says what it shows, and its code is found", () => {
  for (const [path, module] of Object.entries(drawn)) expect(examplesOf(written[path]).map((one) => one.name).sort(), path).toEqual(Object.keys(module).sort());
});

it("everything a person can reach in an example has a name", () => {
  for (const [path, module] of Object.entries(drawn))
    for (const [name, Example] of Object.entries(module)) {
      const { container, unmount } = render(<Example />);
      for (const reached of container.querySelectorAll(":is(button, a[href], input, [role=slider]):not([aria-hidden=true])")) expect(reached, `${file(path)} ${name}`).toHaveAccessibleName();
      unmount();
    }
});

it("a prop is read with its type, its words and whether it can be left out", () => {
  const button = offers.find((one) => one.name === "Button")!;
  expect(button.rest).toBe(true);
  expect(button.props.find((prop) => prop.name === "on")).toEqual({ name: "on", type: "boolean", optional: true, says: "Whether a toggle is on; left out for a button that is no toggle." });
  expect(button.props.find((prop) => prop.name === "variant")!.type).toContain('"quiet-accent"');
  expect(button.props.some((prop) => prop.name === "onClick")).toBe(false);
  expect(offers.find((one) => one.name === "Capsule")!.props.find((prop) => prop.name === "items")).toMatchObject({ type: "readonly CapsuleItem<T>[]", optional: false });
  expect(offers.find((one) => one.name === "Checkbox")!.props.find((prop) => prop.name === "ariaLabel")!.type).toBe("string");
  expect(offers.find((one) => one.name === "Dot")).toMatchObject({ rest: true, props: [] });
  expect(offers.filter((one) => one.part).map((one) => one.name).sort()).toEqual(["CapsuleItem", "LineTab", "PageHead", "PanelFold", "PanelResize", "StackItem", "TabsHead", "TitleHead", "TrafficLabels", "TrailPart"]);
});
