import assert from "node:assert/strict";
import { test } from "node:test";
import { search } from "../lib/search.mjs";

// Made-up test data. None of it appears on the website.
const entries = [
  { title: "Test shop", text: "Glass recycling in Decatur" },
  { title: "Recycling", text: "What goes in the bin" },
  { title: "Tree planting", text: "Anne's EV charger" },
];
const titles = (query) => search(entries, query).map((entry) => entry.title);

test("title matches come first", () => {
  assert.deepEqual(titles("recycling"), ["Recycling", "Test shop"]);
});

test("different forms of a word match, in any letter case", () => {
  assert.deepEqual(titles("RECYCLE"), ["Recycling", "Test shop"]);
  assert.deepEqual(titles("trees"), ["Tree planting"]);
  assert.deepEqual(titles("plant"), ["Tree planting"]);
  assert.deepEqual(titles("annes"), ["Tree planting"]);
});

test("a very short word only matches a whole word", () => {
  assert.deepEqual(titles("ev"), ["Tree planting"]);
  assert.deepEqual(titles("tr"), []);
});

test("every word has to match", () => {
  assert.deepEqual(titles("glass decatur"), ["Test shop"]);
  assert.deepEqual(titles("glass tree"), []);
});

test("an empty search or only punctuation finds nothing", () => {
  assert.deepEqual(titles("  "), []);
  assert.deepEqual(titles("?!"), []);
});
