// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

// @vitest-environment happy-dom
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { ColourPicker, Panel, PanelGroup, PanelItem, ScrubValue, Scroller, StackPanel, type StackItem } from "../src/index.js";

describe("ScrubValue", () => {
  const shown = () => {
    const heard: string[] = [];
    render(<ScrubValue label="Size" value={50} min={0} max={100} step={5} format={(v) => `${v} px`} onChange={(v) => heard.push(`now ${v}`)} onChangeEnd={(v) => heard.push(`end ${v}`)} />);
    const slider = screen.getByRole("slider", { name: "Size" });
    slider.setPointerCapture = () => {};
    return { heard, slider };
  };

  it("follows a drag in steps, held to its ends, and says once where it was let go", () => {
    const { heard, slider } = shown();
    fireEvent.pointerDown(slider, { clientX: 0, pointerId: 1 });
    fireEvent.pointerMove(slider, { clientX: 21 });
    fireEvent.pointerMove(slider, { clientX: 22 });
    fireEvent.pointerMove(slider, { clientX: 900 });
    fireEvent.pointerUp(slider);
    expect(heard).toEqual(["now 60", "now 100", "end 100"]);
  });

  it("takes a click for no change", () => {
    const { heard, slider } = shown();
    fireEvent.pointerDown(slider, { clientX: 0, pointerId: 1 });
    fireEvent.pointerUp(slider);
    expect(heard).toEqual([]);
  });

  it("steps by the arrows, ten at once with Shift", () => {
    const { heard, slider } = shown();
    fireEvent.keyDown(slider, { key: "ArrowUp" });
    fireEvent.keyDown(slider, { key: "ArrowLeft", shiftKey: true });
    expect(heard).toEqual(["now 55", "end 55", "now 0", "end 0"]);
  });
});

it("a colour picker keeps the hue of a colour gone grey", () => {
  render(<Held />);
  const hue = () => screen.getByRole<HTMLInputElement>("slider", { name: /hue/i }).value;
  const before = hue();
  fireEvent.change(screen.getAllByRole("slider", { name: /colou?r picker/i })[0], { target: { value: "0" } });
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("#CCCCCC");
  expect(hue()).toBe(before);
});

function Held() {
  const [hex, setHex] = useState("#3366cc");
  return <ColourPicker label="Ink" value={hex} onChange={setHex} />;
}

describe("StackPanel", () => {
  const items: StackItem[] = [
    { id: "ink", thumb: null, name: "Ink", shown: true },
    { id: "wash", thumb: null, name: "Wash", shown: false },
    { id: "odd", thumb: null, name: "Odd", shown: true, hides: false },
  ];
  const labels = { fold: "Fold", unfold: "Unfold", hide: "Hide", show: "Show" };
  const panel = (more: Partial<Parameters<typeof StackPanel>[0]> = {}) => {
    const heard = { onChoose: vi.fn(), onOpen: vi.fn(), onShow: vi.fn(), onFold: vi.fn() };
    render(<StackPanel title="Layers" items={items} chosen="wash" chosenLine="Opacity" floor={{ icon: null, label: "The mod's own" }} folded={false} labels={labels} {...heard} {...more} />);
    return heard;
  };

  it("chooses, opens and shows an item, and leaves one alone that cannot be hidden", async () => {
    const heard = panel();
    await userEvent.dblClick(screen.getByRole("button", { name: "Ink" }));
    await userEvent.click(screen.getByRole("button", { name: "Show" }));
    expect(heard.onChoose).toHaveBeenCalledWith("ink");
    expect(heard.onOpen).toHaveBeenCalledExactlyOnceWith("ink");
    expect(heard.onShow).toHaveBeenCalledExactlyOnceWith("wash", true);
    expect(screen.getAllByRole("button", { name: "Hide" }).map((one) => (one as HTMLButtonElement).disabled)).toEqual([false, true]);
  });

  it("gives its place to the item that is open, and its head the way back", async () => {
    const back = vi.fn();
    panel({ detail: { name: "Ink", back: { label: "Back", onClick: back }, body: "Its settings" } });
    expect(screen.getByRole("heading")).toHaveTextContent("Ink");
    expect(screen.getByText("Its settings")).toBeInTheDocument();
    expect(screen.queryByRole("list")).toBeNull();
    await userEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(back).toHaveBeenCalledOnce();
  });

  it("folds to a bar that says how many it holds", async () => {
    const heard = panel({ folded: true });
    expect(screen.queryByRole("list")).toBeNull();
    expect(screen.getByRole("toolbar", { name: "Layers" })).toHaveTextContent("Layers 3");
    await userEvent.click(screen.getByRole("button", { name: "Unfold" }));
    expect(heard.onFold).toHaveBeenCalledWith(false);
  });
});

describe("Panel", () => {
  function dock() {
    const onChange = vi.fn();
    const onReset = vi.fn();
    render(<Panel dock="end" head={{ title: "Parts" }}
      resize={{ width: 320, min: 280, max: 400, label: "Resize parts", onChange, onReset }} />);
    const grip = screen.getByRole("separator", { name: "Resize parts" });
    grip.setPointerCapture = () => {};
    return { grip, onChange, onReset };
  }

  it("previews the moving edge and commits the bounded width only on release", () => {
    const { grip, onChange } = dock();
    fireEvent.pointerDown(grip, { pointerId: 1, clientX: 100, button: 0 });
    fireEvent.pointerMove(grip, { pointerId: 1, clientX: 50 });
    expect(grip).toHaveAttribute("aria-valuenow", "370");
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.pointerUp(grip, { pointerId: 1, clientX: 0 });
    expect(onChange).toHaveBeenCalledExactlyOnceWith(400);
  });

  it("drops a cancelled preview and ignores unrelated pointers", () => {
    const { grip, onChange } = dock();
    fireEvent.pointerDown(grip, { pointerId: 1, clientX: 100, button: 0 });
    fireEvent.pointerMove(grip, { pointerId: 2, clientX: 50 });
    expect(grip).toHaveAttribute("aria-valuenow", "320");
    fireEvent.pointerMove(grip, { pointerId: 1, clientX: 180 });
    expect(grip).toHaveAttribute("aria-valuenow", "280");
    fireEvent.pointerCancel(grip, { pointerId: 1 });
    expect(grip).toHaveAttribute("aria-valuenow", "320");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("moves the divider by keyboard and restores the default by key or double click", async () => {
    const { grip, onChange, onReset } = dock();
    grip.focus();
    await userEvent.keyboard("{ArrowLeft}{Shift>}{ArrowRight}{/Shift}{Home}{End}{Enter}");
    expect(onChange.mock.calls).toEqual([[328], [319], [280], [400]]);
    fireEvent.doubleClick(grip);
    expect(onReset).toHaveBeenCalledTimes(2);
  });

  it("keeps actions separate from selection and group content mounted while folded", async () => {
    const pick = vi.fn();
    const user = userEvent.setup();
    render(
      <Panel dock="end" head={{ title: "Layers" }}>
        <PanelGroup title="Clothes" count={1}>
          <PanelItem label="Coat" meta="2 maps" selected onSelect={pick} actions={<button>Hide</button>} />
        </PanelGroup>
      </Panel>,
    );
    const row = screen.getByRole("button", { name: "Coat", pressed: true });
    await user.click(screen.getByText("Hide"));
    expect(pick).not.toHaveBeenCalled();
    await user.click(row);
    expect(pick).toHaveBeenCalledOnce();
    await user.click(screen.getByText("Clothes"));
    expect(row.closest("details")).not.toHaveAttribute("open");
    expect(row).toBeInTheDocument();
  });

  const tabs = [
    { id: "parts" as const, label: "Parts", count: 12 },
    { id: "issues" as const, label: "Issues", count: 0, marked: true },
  ];

  it("folds to the name and count of the list it shows", () => {
    const fold = { folded: true, onFold: () => {}, labels: { fold: "Fold", unfold: "Unfold" } };
    render(<Panel head={{ tabs, active: "issues", onSelect: () => {}, ariaLabel: "Lists" }} fold={fold}>Rows</Panel>);
    expect(screen.getByRole("toolbar", { name: "Lists" })).toHaveTextContent("Issues 0");
    expect(screen.queryByText("Rows")).toBeNull();
  });

  it("is moved by its head alone, and says nothing of it where it is not", () => {
    const heard = vi.fn();
    const { rerender } = render(<Panel head={{ title: "Parts" }} handle={{ onPointerDown: heard }}>Rows</Panel>);
    fireEvent.pointerDown(screen.getByText("Rows"));
    expect(heard).not.toHaveBeenCalled();
    fireEvent.pointerDown(screen.getByRole("heading"));
    expect(heard).toHaveBeenCalledOnce();
    expect(document.querySelectorAll("[data-handle]")).toHaveLength(1);
    rerender(<Panel head={{ title: "Parts" }}>Rows</Panel>);
    expect(document.querySelector("[data-handle]")).toBeNull();
  });
});

describe("Scroller", () => {
  const sized = (el: HTMLElement, clientHeight: number, scrollHeight: number) => {
    Object.defineProperties(el, { clientHeight: { value: clientHeight }, scrollHeight: { value: scrollHeight } });
    return el;
  };

  it("tells its host of a scroll as well as its thumb", () => {
    const heard = vi.fn();
    render(<Scroller data-testid="s" onScroll={heard} />);
    fireEvent.scroll(screen.getByTestId("s"));
    expect(heard).toHaveBeenCalledOnce();
    expect(screen.getByTestId("s").dataset.scrolling).toBe("true");
  });

  it("gives past its end, but not where all of it is in sight or less motion is asked", () => {
    render(
      <>
        <Scroller data-testid="long" />
        <Scroller data-testid="short" />
      </>,
    );
    const pulled = (el: HTMLElement) => {
      fireEvent.wheel(el, { deltaY: -96 });
      return el.style.transform;
    };
    const long = sized(screen.getByTestId("long"), 100, 400);
    expect(pulled(sized(screen.getByTestId("short"), 100, 100))).toBe("");
    document.documentElement.dataset.reduceMotion = "on";
    expect(pulled(long)).toBe("");
    delete document.documentElement.dataset.reduceMotion;
    expect(pulled(long)).toBe("translate3d(0, 48px, 0)");
    expect((long.firstElementChild as HTMLElement).style.transform).toBe("translate3d(0, -48px, 0)");
  });
});
