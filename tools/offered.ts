// SPDX-FileCopyrightText: 2026 stringwright
// SPDX-License-Identifier: GPL-3.0-or-later

import { basename, join } from "node:path";
import ts from "typescript";
import { ROOT } from "./sheets.ts";

export interface Prop {
  name: string;
  type: string;
  optional: boolean;
  says: string;
}

export interface Offered {
  name: string;
  /** The file of `src/` it is written in, without its ending. */
  file: string;
  says: string;
  props: Prop[];
  /** Whether it also takes what the element it draws takes. */
  rest: boolean;
  /** Whether it is what a prop is made of, rather than a component. */
  part: boolean;
}

const SRC = join(ROOT, "src").replaceAll("\\", "/");

/** What `src/index.ts` offers, each with the props written for it, read from the types; of its types, those a prop names. */
export function offered(): Offered[] {
  const index = `${SRC}/index.ts`;
  const program = ts.createProgram([index], { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, jsx: ts.JsxEmit.ReactJSX, strict: true, skipLibCheck: true, noEmit: true });
  const checker = program.getTypeChecker();
  const says = (symbol: ts.Symbol) => ts.displayPartsToString(symbol.getDocumentationComment(checker)).replace(/\s+/g, " ");
  const typed = (node: ts.TypeNode) => {
    const type = checker.getTypeFromTypeNode(node);
    const words = type.isUnion() && type.aliasSymbol && type.types.every((one) => one.isStringLiteral());
    return words ? { type: type.types.map((one) => checker.typeToString(one)).join(" | "), says: says(type.aliasSymbol!) } : { type: node.getText().replace(/\s+/g, " "), says: "" };
  };

  const propsOf = (type: ts.Type): { all: number; props: Prop[] } => {
    const all = checker.getPropertiesOfType(type);
    const props = all.flatMap((prop) => {
      const written = (prop.declarations ?? []).filter((d) => ts.isPropertySignature(d) && d.getSourceFile().fileName.startsWith(SRC)) as ts.PropertySignature[];
      if (!written.length) return [];
      const read = written.map((one) => typed(one.type!)).filter(({ type }) => type !== "never");
      return [{ name: prop.name, type: [...new Set(read.map(({ type }) => type))].join(" | "), optional: Boolean(prop.flags & ts.SymbolFlags.Optional), says: says(prop) || read[0].says }];
    });
    return { all: all.length, props };
  };

  const found = checker.getExportsOfModule(checker.getSymbolAtLocation(program.getSourceFile(index)!)!).map((exported) => {
    const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
    const at = symbol.valueDeclaration;
    const from = at ?? symbol.declarations![0];
    const taken = at && checker.getTypeOfSymbolAtLocation(symbol, at).getCallSignatures()[0]?.parameters[0];
    const { all, props } = at ? (taken ? propsOf(checker.getTypeOfSymbolAtLocation(taken, at)) : { all: 0, props: [] }) : propsOf(checker.getDeclaredTypeOfSymbol(symbol));
    const component = Boolean(at) && /^[A-Z]/.test(exported.name);
    return { name: exported.name, file: basename(from.getSourceFile().fileName).replace(/\.tsx?$/, ""), says: says(symbol), props, rest: component && props.length < all, part: !at };
  });
  const spoken = found.filter((one) => !one.part).flatMap((one) => one.props.map((prop) => prop.type)).join(" ");
  return found.filter((one) => !one.part || (one.props.length > 0 && new RegExp(`\\b${one.name}\\b`).test(spoken)));
}
