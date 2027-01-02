// Runs before every build. If any content breaks a rule, the build stops and
// the live site stays as it was.
import { existsSync, readFileSync } from "node:fs";
import { findProblems } from "../lib/content-rules.mjs";

const read = (name) => JSON.parse(readFileSync(new URL(`../content/${name}.json`, import.meta.url), "utf8"));
const { cities } = read("site");
const context = {
  cities: Object.values(cities).flat(),
  now: new Date(),
  fileExists: (file) => existsSync(new URL(`../public/${file}`, import.meta.url)),
};

const problems = ["events", "programs", "shops", "groups", "links", "articles", "gallery", "spotlight", "guides"].flatMap((type) =>
  findProblems(type, read(type), context),
);
for (const { id } of read("guides")) {
  if (!existsSync(new URL(`../content/guides/${id}.md`, import.meta.url))) {
    problems.push(`guides: "${id}" has no text file at content/guides/${id}.md`);
  }
}

if (problems.length > 0) {
  console.error(`Content check found ${problems.length} problem(s):\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log("Content check passed.");
