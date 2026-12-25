// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import type { CSSProperties, ReactNode } from "react";
import { Label, Slider as AriaSlider, SliderOutput, SliderThumb, SliderTrack } from "react-aria-components";
import { classes } from "./classes.js";

export interface SliderProps {
  label: ReactNode;
  /** Read out alone, of an inline one whose line says it already. */
  hideLabel?: boolean;
  value: number;
  onChange: (value: number) => void;
  /** Hears the value let go on, for what is costly to apply. */
  onChangeEnd?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** How the reading is written: `60%`. */
  format?: (value: number) => string;
  disabled?: boolean;
  /** Label, track and reading on one line of a bar. */
  inline?: boolean;
  /** The inline track's pixels, 88 where none are given, or `fill` for the room the line leaves. */
  width?: number | "fill";
  className?: string;
}

/** A value along a range, its reading beside its label. */
export function Slider({ label, hideLabel, value, onChange, onChangeEnd, min = 0, max = 100, step = 1, format = String, disabled, inline, width = 88, className }: SliderProps) {
  const fill = inline && width === "fill";
  const track = inline ? ({ "--lm-track": fill ? "minmax(0, 1fr)" : `${width}px` } as CSSProperties) : undefined;
  return (
    <AriaSlider
      style={track}
      data-fill={fill || undefined}
      value={value}
      onChange={(next) => onChange(next as number)}
      onChangeEnd={(next) => onChangeEnd?.(next as number)}
      minValue={min}
      maxValue={max}
      step={step}
      isDisabled={disabled}
      className={classes("lm-slider", inline && "lm-slider--inline", inline && hideLabel && "lm-slider--bare", className)}
    >
      <div className="lm-slider__head">
        <Label className={inline && hideLabel ? "lm-unseen" : "lm-slider__label"}>{label}</Label>
        <SliderOutput className="lm-slider__value lm-tnum">{({ state }) => format(state.values[0])}</SliderOutput>
      </div>
      <SliderTrack className="lm-slider__track">
        {({ state }) => (
          <>
            <span className="lm-slider__fill" style={{ width: `${state.getThumbPercent(0) * 100}%` }} />
            <SliderThumb className="lm-slider__thumb" />
          </>
        )}
      </SliderTrack>
    </AriaSlider>
  );
}
