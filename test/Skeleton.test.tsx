// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later
// @vitest-environment happy-dom

import { expect, it } from "vitest";
import { render } from "@testing-library/react";
import { Skeleton } from "../src/Skeleton.js";

it("holds the space of the pending picture without announcing it", () => {
  const { container } = render(<Skeleton width="100%" height={96} />);
  expect(container.firstChild).toHaveStyle({ width: "100%", height: "96px" });
  expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
});
