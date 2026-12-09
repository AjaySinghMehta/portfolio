import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import ts from "typescript";

const content = await readFile(
  new URL("../src/portfolio/content.ts", import.meta.url),
  "utf8",
);
const compiled = ts.transpileModule(content, {
  compilerOptions: { module: ts.ModuleKind.ESNext },
}).outputText;
const { profile, projects, stages } = await import(
  `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
);
assert.equal(
  new Set(projects.map((p) => p.id)).size,
  projects.length,
  "Project IDs must be unique",
);
assert.equal(projects.filter((p) => p.category === "Voice AI").length, 5);
assert.equal(projects.filter((p) => p.category === "Agent systems").length, 2);
assert.equal(stages.length, 4);
assert.ok(
  projects
    .filter((p) => ["retrieval"].includes(p.id))
    .every((p) => p.status === "In progress"),
);
for (const p of projects)
  for (const field of [
    "title",
    "description",
    "challenge",
    "contribution",
    "tradeoff",
    "outcome",
  ])
    assert.ok(p[field]?.trim(), `${p.id}: missing ${field}`);
for (const href of [profile.github, profile.linkedin])
  assert.equal(new URL(href).protocol, "https:");
const root = new URL("../dist/", import.meta.url);
const html = await readFile(new URL("index.html", root), "utf8");
assert.ok(html.includes("Ajay Singh Mehta"));
assert.ok(!html.includes("Mine Sapra"));
const files = await readdir(root);
for (const prohibited of ["models", "research", "images"])
  assert.ok(
    !files.includes(prohibited),
    `Legacy assets leaked into build: ${prohibited}`,
  );
const resume = await readFile(
  new URL("resume/Ajay_Singh_Mehta_AI_Engineer.docx", root),
);
assert.equal(
  resume.subarray(0, 2).toString(),
  "PK",
  "Resume must be a real DOCX archive",
);
for (const match of html.matchAll(/(?:src|href)="(\/[^"#]+)"/g))
  await readFile(new URL(`.${match[1]}`, root));
console.log(
  "PASS: project content, categories, statuses, profile URLs, built assets, resume, and legacy-asset exclusion",
);

assert.equal(
  projects.find((p) => p.id === "translation").status,
  "Professional work",
);
assert.ok(projects.find((p) => p.id === "llm").contribution.includes("Hosted"));
