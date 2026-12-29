// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later
// @vitest-environment happy-dom

import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Trail } from "../src/Trail.js";
import { fitted } from "../src/fitted.js";

it("a trail has room for its last part, then the first, then those nearest to the last", () => {
  const widths = [50, 100, 100, 100, 60];
  const at = (space: number) => Object.values(fitted(widths, 20, space));
  expect(at(410)).toEqual([0, 0, 0]);
  // Only one gives way, cut short, without the button.
  expect(at(400)).toEqual([1, 1, 90]);
  expect(at(340)).toEqual([1, 2, 0]);
  expect(at(320)).toEqual([1, 2, 90]);
  expect(at(130)).toEqual([1, 4, 0]);
  expect(at(100)).toEqual([0, 4, 0]);
  // The last one is cut short only if it is wider than all there is.
  expect(at(70)).toEqual([0, 4, 50]);
  expect(Object.values(fitted([90], 20, 40))).toEqual([0, 0, 40]);
});

it("the parts without room are in a list, and each leads there", async () => {
  const wide = vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
    return { width: this.tagName === "NAV" ? 200 : 60 } as DOMRect;
  });
  const parts = ["Game", "Client", "Content", "Art"].map((label) => ({ id: label, label }));
  const onSelect = vi.fn();
  render(<Trail parts={parts} onSelect={onSelect} ariaLabel="Folder" moreLabel="More folders" />);
  const trail = screen.getByRole("navigation", { name: "Folder" });
  expect(within(trail).getAllByRole("button").map((button) => button.textContent)).toEqual(["Game", "\u2026", "Art"]);
  expect(screen.getByRole("button", { name: "Art" })).toHaveAttribute("aria-current", "location");
  await userEvent.click(screen.getByRole("button", { name: "More folders" }));
  await userEvent.click(screen.getByRole("button", { name: "Content" }));
  expect(onSelect).toHaveBeenCalledExactlyOnceWith("Content");
  expect(screen.queryByRole("button", { name: "Client" })).toBeNull();
  wide.mockRestore();
});
