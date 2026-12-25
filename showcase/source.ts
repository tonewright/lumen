// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

export interface Example {
  name: string;
  title: string;
  says: string;
  code: string;
  /** Drawn over a picture: one whose name starts with `OnPicture`. */
  onPicture: boolean;
}

const EXAMPLE = /\/\*\* (.+?) \*\/\nexport function (\w+)\(\) \{\n[\s\S]*?\n\}(?=\n|$)/g;
const CONSTANT = /^const (\w+) = [\s\S]*?;\n(?=\n|$)/gm;

/** `StackPanel` as a person writes it: `Stack panel`. */
export function spoken(name: string): string {
  const words = name.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
  return words[0].toUpperCase() + words.slice(1);
}

/** The examples of a file of `examples/`: each function it exports under a line that says what it shows, printed after
 * the constants of the file it reads. */
export function examplesOf(file: string): Example[] {
  const text = file.replaceAll("\r\n", "\n");
  const constants = [...text.matchAll(CONSTANT)];
  return [...text.matchAll(EXAMPLE)].map(([whole, says, name]) => {
    const written = whole.slice(whole.indexOf("\n") + "\nexport ".length);
    const read = constants.filter(([, constant]) => new RegExp(`\\b${constant}\\b`).test(written)).map(([constant]) => constant);
    const onPicture = name.startsWith("OnPicture");
    return { name, title: name === "OnPicture" ? "On a picture" : spoken(onPicture ? name.slice("OnPicture".length) : name), says, code: [...read, written].join("\n"), onPicture };
  });
}
