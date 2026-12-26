// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later
// @vitest-environment happy-dom

import { expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select } from "../src/Select.js";

it("chooses a key by keyboard and returns focus to the trigger", async () => {
  const change = vi.fn();
  const user = userEvent.setup();
  const options = [{ value: "a", label: "First" }, { value: "b", label: "Second" }];
  render(<Select ariaLabel="View" options={options} value="a" onChange={change} />);
  const button = screen.getByRole("button", { name: /View/ });
  await user.click(button);
  const second = await screen.findByRole("option", { name: "Second" });
  second.focus();
  await user.keyboard("{Enter}");
  expect(change).toHaveBeenCalledWith("b");
  await vi.waitFor(() => expect(button).toHaveFocus());
});
