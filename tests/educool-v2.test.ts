import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { projects, featuredProjects } from "../lib/projects";

test("Educool V2 has its own teacher case study, separate from Cool Bank", () => {
  const project = projects.find(({ slug }) => slug === "educool-v2");
  assert.ok(project);
  assert.ok(projects.find(({ slug }) => slug === "educool-la-herse"));
  assert.equal(project.evidenceLevel, "private");
  assert.equal(project.fullColorMedia, true);
  assert.ok((project.gallery?.length ?? 0) >= 3);
  assert.match(project.repoStatus ?? "", /privé/);
  assert.deepEqual(featuredProjects.map(({ slug }) => slug), ["iscom", "les-petites-griffes", "job-radar"]);
  for (const file of ["llms.txt", "profile.md", "profile.json"]) {
    assert.match(readFileSync(new URL(`../public/${file}`, import.meta.url), "utf8"), /educool-v2/);
  }
});

test("la version pour les autres classes reste décrite sans nom ni détail", () => {
  for (const file of ["llms.txt", "projects/educool-v2.md"]) {
    const text = readFileSync(new URL(`../public/${file}`, import.meta.url), "utf8");
    assert.match(text, /autres classes/);
    assert.doesNotMatch(text, /mes ceintures|clairière|sentier|widget|consigne/i);
  }
});
