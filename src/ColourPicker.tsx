// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { useState, type ReactNode } from "react";
import { ColorArea, ColorField, ColorPicker as AriaColorPicker, ColorSlider, ColorSwatch, ColorThumb, Input, SliderTrack, parseColor, type Color } from "react-aria-components";

const hexOf = (colour: Color) => colour.toString("hex").toLowerCase();
const parts = (hex: string) => parseColor(hex).toFormat("hsb");

export interface ColourPickerProps {
  /** `#rrggbb`, as both callbacks are given. */
  value: string;
  onChange: (hex: string) => void;
  /** Hears the colour let go on, or typed. */
  onChangeEnd?: (hex: string) => void;
  label: string;
  /** After the hex, on its row. */
  children?: ReactNode;
}

/** A colour from a square of saturation and brightness, a bar of hue and a typed hex. */
export function ColourPicker({ value, onChange, onChangeEnd, label, children }: ColourPickerProps) {
  // Held as hue, saturation and brightness: a grey's hex has lost its hue, and read back would snap the bar to red.
  const [colour, setColour] = useState(() => parts(value));
  const [said, setSaid] = useState(value.toLowerCase());
  if (value.toLowerCase() !== said) {
    setSaid(value.toLowerCase());
    if (value.toLowerCase() !== hexOf(colour)) setColour(parts(value));
  }
  const moved = (next: Color) => {
    setColour(next);
    setSaid(hexOf(next));
    onChange(hexOf(next));
  };
  const ended = (next: Color | null) => next && onChangeEnd?.(hexOf(next));

  return (
    <AriaColorPicker value={colour} onChange={moved}>
      <div className="lm-colourpicker" role="group" aria-label={label}>
        <ColorArea className="lm-colourpicker__area" colorSpace="hsb" xChannel="saturation" yChannel="brightness" onChangeEnd={ended}>
          <ColorThumb className="lm-colourpicker__thumb" />
        </ColorArea>
        <ColorSlider className="lm-colourpicker__hue" colorSpace="hsb" channel="hue" onChangeEnd={ended}>
          <SliderTrack className="lm-colourpicker__track">
            <ColorThumb className="lm-colourpicker__thumb" />
          </SliderTrack>
        </ColorSlider>
        <div className="lm-colourpicker__row">
          <ColorSwatch className="lm-colourpicker__swatch" />
          <ColorField className="lm-colourpicker__field" aria-label={label} onChange={ended}>
            <Input className="lm-colourpicker__hex" />
          </ColorField>
          {children}
        </div>
      </div>
    </AriaColorPicker>
  );
}
