import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";
const load = async (path) => {
  const source = await readFile(new URL(path, import.meta.url), "utf8");
  const code = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2020,
    },
  }).outputText;
  return import(
    `data:text/javascript;base64,${Buffer.from(code).toString("base64")}`
  );
};
const { parseProjects, serializeProjects, safeProjectUrl, loadProjects } =
  await load("../src/portfolio/project-model.ts");
const { projects } = await load("../src/portfolio/content.ts");
assert.equal(parseProjects(serializeProjects(projects)).length, 11);
const custom = {
  ...projects[0],
  id: "new-project",
  name: "Local <script>text</script>",
  repoUrl: "https://github.com/AjaySinghMehta/example",
};
assert.equal(
  parseProjects(serializeProjects([custom]))[0].name,
  custom.name,
  "Content stays plain text; React escapes it when rendered",
);
assert.throws(
  () => parseProjects(serializeProjects([projects[0], projects[0]])),
  /unique/,
);
assert.throws(
  () =>
    parseProjects(
      serializeProjects([{ ...custom, repoUrl: "javascript:alert(1)" }]),
    ),
  /HTTPS/,
);
assert.throws(
  () =>
    parseProjects(
      serializeProjects([
        { ...custom, demoUrl: "https://user:secret@example.com" },
      ]),
    ),
  /HTTPS/,
);
assert.throws(
  () => parseProjects(serializeProjects([{ ...custom, name: " " }])),
  /name/,
);
assert.throws(
  () =>
    parseProjects(
      serializeProjects([{ ...custom, tags: Array(9).fill("tool") }]),
    ),
  /8 technology/,
);
assert.throws(
  () =>
    parseProjects(serializeProjects([{ ...custom, status: "Fake launch" }])),
  /statuses/,
);
assert.throws(() => parseProjects('{"version":2,"projects":[]}'), /version 1/);
assert.throws(() => parseProjects(" ".repeat(200001)), /200 KB/);
assert.throws(() => parseProjects('{"version":1,"projects":[null]}'), /object/);
assert.deepEqual(
  parseProjects(serializeProjects([])),
  [],
  "An intentionally empty collection remains empty",
);
assert.equal(safeProjectUrl("http://example.com"), false);
assert.equal(safeProjectUrl("https://example.com"), true);
assert.equal(safeProjectUrl(""), true);
globalThis.localStorage = { getItem: () => serializeProjects([custom]) };
assert.equal(loadProjects(projects).projects[0].id, custom.id);
globalThis.localStorage = { getItem: () => "invalid" };
assert.equal(loadProjects(projects).projects, projects);
assert.ok(loadProjects(projects).warning);
globalThis.localStorage = {
  getItem: () => {
    throw new Error("blocked");
  },
};
assert.equal(loadProjects(projects).projects, projects);
console.log(
  "PASS: project import boundaries, URL safety, schema validation, persistence recovery, and empty collections",
);

const { legacyProjects } = await load("../src/portfolio/legacy-projects.ts");
const editedLegacy = legacyProjects.map(p => p.id === "translation" ? {...p, role:"My custom role"} : p);
globalThis.localStorage = {getItem:()=>JSON.stringify({version:1,projects:[...editedLegacy,custom]})};
const upgraded=loadProjects(projects,legacyProjects).projects;
assert.equal(upgraded.find(p=>p.id==="translation").status,"Professional work");
assert.equal(upgraded.find(p=>p.id==="translation").role,"My custom role");
assert.ok(upgraded.some(p=>p.id==="llm"));
assert.ok(upgraded.some(p=>p.id===custom.id));
globalThis.localStorage={getItem:()=>serializeProjects(upgraded.filter(p=>p.id!=="llm"))};
assert.ok(!loadProjects(projects,legacyProjects).projects.some(p=>p.id==="llm"),"Do not resurrect a deliberately removed project");
globalThis.localStorage={getItem:()=>JSON.stringify({version:1,projects:[]})};
assert.equal(loadProjects(projects,legacyProjects).projects.length,0);
console.log("PASS: starter content upgrade preserves edited fields, custom projects, removals, and empty collections");

const {revisionTwoProjects}=await load("../src/portfolio/revision-two-projects.ts");
globalThis.localStorage={getItem:()=>JSON.stringify({version:1,contentRevision:2,projects:revisionTwoProjects.map(p=>p.id==="llm"?{...p,role:"My own model role"}:p)})};
const latest=loadProjects(projects,legacyProjects,revisionTwoProjects).projects;
assert.ok(latest.some(p=>p.id==="callconnect"));
assert.ok(latest.some(p=>p.id==="callgw"));
assert.equal(latest.find(p=>p.id==="llm").role,"My own model role");
assert.match(latest.find(p=>p.id==="llm").contribution,/Azure VM/);
globalThis.localStorage={getItem:()=>serializeProjects(latest.filter(p=>p.id!=="callgw"))};
assert.ok(!loadProjects(projects,legacyProjects,revisionTwoProjects).projects.some(p=>p.id==="callgw"));
console.log("PASS: revision 2 upgrades add Call Connect and CallGW while preserving edits and removals");
