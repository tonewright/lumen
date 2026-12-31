// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

// @vitest-environment happy-dom
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState, type ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { Button, Capsule, Checkbox, Dot, Popover, Radio, RadioGroup, Slider, Switch, TrafficLights, buttonClass } from "../src/index.js";

function Held<T>({ from, children }: { from: T; children: (value: T, set: (value: T) => void) => ReactNode }) {
  const [value, set] = useState(from);
  return children(value, set);
}

describe("Button", () => {
  it("says it is pressed only where it is a toggle", () => {
    render(
      <>
        <Button on={false}>Off</Button>
        <Button on>On</Button>
        <Button>Plain</Button>
      </>,
    );
    expect(["Off", "On", "Plain"].map((name) => screen.getByRole("button", { name }).getAttribute("aria-pressed"))).toEqual(["false", "true", null]);
  });

  it("lends its classes to an element that cannot be one", () => {
    expect(buttonClass({ variant: "on-media", size: "sm", icon: true, className: "mine" })).toBe("lm-btn lm-btn--icon lm-btn--sm lm-btn--on-media mine");
    expect(buttonClass({})).toBe("lm-btn");
  });
});

it("a switch is named, and the space bar turns it", async () => {
  render(<Held from={false}>{(on, set) => <Switch checked={on} onChange={set} label="Show hidden files" />}</Held>);
  await userEvent.tab();
  await userEvent.keyboard(" ");
  expect(screen.getByRole("switch", { name: "Show hidden files" })).toBeChecked();
});

it("the visible switch name and space bar operate the same control", async () => {
  render(<Held from={false}>{(on, set) => <Switch checked={on} onChange={set} label="Grid" showLabel />}</Held>);
  const input = screen.getByRole("switch", { name: "Grid" });
  await userEvent.click(screen.getByText("Grid"));
  expect(input).toBeChecked();
  input.focus();
  await userEvent.keyboard(" ");
  expect(input).not.toBeChecked();
});

describe("Checkbox", () => {
  it("is turned by the space bar", async () => {
    render(<Held from={false}>{(on, set) => <Checkbox checked={on} onChange={set}>Include hidden</Checkbox>}</Held>);
    await userEvent.tab();
    await userEvent.keyboard(" ");
    expect(screen.getByRole("checkbox", { name: "Include hidden" })).toBeChecked();
  });

  it("is named without a label, and can be neither on nor off", () => {
    render(<Checkbox checked={false} indeterminate ariaLabel="Everything" onChange={() => {}} />);
    const box = screen.getByRole<HTMLInputElement>("checkbox", { name: "Everything" });
    expect([box.indeterminate, box.checked]).toEqual([true, false]);
  });
});

it("a radio group is one stop, and the arrows move its choice", async () => {
  render(
    <Held from="winter">
      {(value, set) => (
        <RadioGroup ariaLabel="Which copy to keep?" value={value} onChange={set}>
          <Radio value="winter">Winter</Radio>
          <Radio value="summer">Summer</Radio>
        </RadioGroup>
      )}
    </Held>,
  );
  await userEvent.tab();
  await userEvent.keyboard("{ArrowDown}");
  expect(screen.getByRole("radiogroup", { name: "Which copy to keep?" })).toBeVisible();
  expect(screen.getByRole("radio", { name: "Summer" })).toBeChecked();
});

describe("Capsule", () => {
  const items = [
    { id: "grid", label: "Grid" },
    { id: "rows", label: "Rows" },
  ] as const;

  it("chooses a value as a radio group of one stop, the arrows going round", async () => {
    render(<Held from={"rows" as "grid" | "rows"}>{(id, set) => <Capsule items={items} active={id} onSelect={set} ariaLabel="Layout" />}</Held>);
    await userEvent.tab();
    expect(screen.getByRole("radio", { name: "Rows" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Grid" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Grid" })).toHaveFocus();
    expect(screen.getAllByRole("radio").map((one) => one.tabIndex)).toEqual([0, -1]);
    await userEvent.keyboard("{ArrowUp}");
    expect(screen.getByRole("radio", { name: "Rows" })).toBeChecked();
  });

  it("is a landmark where it goes places, its item the page, Up and Down left to scroll it", async () => {
    const heard = vi.fn();
    render(<Capsule nav items={items} active="rows" onSelect={heard} ariaLabel="Sections" />);
    expect(screen.getByRole("navigation", { name: "Sections" })).toContainElement(screen.getByRole("button", { name: "Rows", current: "page" }));
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    expect(heard).not.toHaveBeenCalled();
    await userEvent.keyboard("{ArrowRight}");
    expect(heard).toHaveBeenCalledWith("grid");
  });

  it("can be reached while nothing is chosen", () => {
    render(<Capsule items={items} active={null} onSelect={() => {}} ariaLabel="Layout" />);
    expect(screen.getAllByRole("radio").map((one) => one.tabIndex)).toEqual([0, -1]);
  });
});

it("a slider whose label is not shown still has its name", () => {
  render(<Slider inline hideLabel label="Opacity" value={40} onChange={() => {}} />);
  expect(screen.getByRole("slider", { name: "Opacity" })).toHaveValue("40");
});

it("a popover opens from its trigger, and Escape gives the trigger its focus back", async () => {
  render(
    <Popover ariaLabel="More" label="More" trigger="lm-barbtn">
      <Button>Inside</Button>
    </Popover>,
  );
  const trigger = screen.getByRole("button", { name: "More" });
  expect(trigger).toHaveClass("lm-barbtn", { exact: true });
  await userEvent.click(trigger);
  expect(await screen.findByRole("dialog", { name: "More" })).toBeInTheDocument();
  await userEvent.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(trigger).toHaveFocus();
});

it("a popover's content can close it", async () => {
  render(
    <Popover ariaLabel="Presets" label="Presets">
      {(close) => <Button onClick={close}>Take this one</Button>}
    </Popover>,
  );
  await userEvent.click(screen.getByRole("button", { name: "Presets" }));
  await userEvent.click(await screen.findByRole("button", { name: "Take this one" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

it("a dot given a role is read out, and any other is not", () => {
  render(
    <>
      <Dot role="img" aria-label="Two warnings" />
      <Dot data-testid="plain" />
    </>,
  );
  expect(screen.getByRole("img", { name: "Two warnings" })).toBeInTheDocument();
  expect(screen.getByTestId("plain")).toHaveAttribute("aria-hidden", "true");
});

it("a maximised window's zoom says it restores", () => {
  render(<TrafficLights onClose={() => {}} onMinimize={() => {}} onZoom={() => {}} maximized labels={{ close: "Close", minimize: "Minimise", zoom: "Zoom", restore: "Put back" }} />);
  expect(screen.getAllByRole("button").map((one) => one.getAttribute("aria-label"))).toEqual(["Close", "Minimise", "Put back"]);
});
