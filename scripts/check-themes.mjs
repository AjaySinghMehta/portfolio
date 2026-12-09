import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";
const source = await readFile(
  new URL("../src/portfolio/themes.ts", import.meta.url),
  "utf8",
);
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText;
const { themes, initialTheme, validTheme } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
);
assert.equal(themes.filter((t) => t.mode === "light").length, 6);
assert.equal(themes.filter((t) => t.mode === "dark").length, 6);
for (const theme of themes) {
  assert.ok(validTheme(theme.id));
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: () => theme.id },
  });
  assert.equal(initialTheme(), theme.id);
}
for (const saved of [null, "invalid"]) {
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: () => saved },
  });
  assert.equal(initialTheme(), "studio");
}
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  get() {
    throw Error("Storage blocked");
  },
});
assert.equal(initialTheme(), "studio");
const css = await readFile(
  new URL("../src/portfolio/themes.css", import.meta.url),
  "utf8",
);
function luminance(hex) {
  const rgb = hex
    .match(/[a-f0-9]{2}/gi)
    .map((v) => parseInt(v, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}
for (const theme of themes) {
  const block = css.match(
    new RegExp(`:root\\[data-theme="${theme.id}"\\]\\s*\\{([^}]+)`),
  )[1];
  const colors = Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*(#[\da-f]{3,6})/g)].map(
      ([, key, value]) => [
        key,
        value.length === 4
          ? "#" + [...value.slice(1)].map((c) => c + c).join("")
          : value,
      ],
    ),
  );
  for (const [fg, bg] of [
    ["text", "bg"],
    ["muted", "bg"],
    ["muted", "panel"],
    ["accent", "tint"],
    ["on-accent", "accent"],
  ]) {
    const a = luminance(colors[fg]),
      b = luminance(colors[bg]);
    const contrast = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    assert.ok(
      contrast >= 4.5,
      `${theme.id}: ${fg}/${bg} contrast ${contrast.toFixed(2)} below 4.5`,
    );
  }
}
console.log(
  "PASS: twelve themes, persisted preference, invalid/blocked storage fallback, and core text contrast",
);
