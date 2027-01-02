import assert from "node:assert/strict";
import { test } from "node:test";
import { findProblems, isPast, todayInDunwoody, upcoming } from "../lib/content-rules.mjs";

// Made-up test data. None of it appears on the website.
const now = new Date("2027-04-10T16:00:00Z"); // noon in Dunwoody
const context = { cities: ["Dunwoody", "Decatur"], now };
const event = {
  id: "test-event", status: "verified", title: "Test event", summary: "Test", start: "2027-04-10T09:00",
  end: "2027-04-10T12:30", city: "Dunwoody", place: "Test", organizer: "Test",
  sourceUrl: "https://example.com/event", lastChecked: "2027-04-09",
};
const check = (type, item) => findProblems(type, [item], context).join("\n");

test("an event is hidden from the minute it ends, not before", () => {
  assert.equal(isPast(event, now), false);
  assert.equal(isPast(event, new Date("2027-04-10T16:29:00Z")), false);
  assert.equal(isPast(event, new Date("2027-04-10T16:30:00Z")), true);
});

test("an event with no end time stays until midnight in Dunwoody", () => {
  for (const start of ["2027-04-10T09:00", "2027-04-10"]) {
    assert.equal(isPast({ start }, new Date("2027-04-11T03:59:00Z")), false);
    assert.equal(isPast({ start }, new Date("2027-04-11T04:00:00Z")), true);
  }
});

test("a multi-day event stays through its last day", () => {
  const days = { start: "2027-04-09", end: "2027-04-11" };
  assert.equal(isPast(days, new Date("2027-04-12T03:00:00Z")), false);
  assert.equal(isPast(days, new Date("2027-04-12T04:00:00Z")), true);
});

test("winter events use standard time", () => {
  const winter = { start: "2027-01-10T09:00", end: "2027-01-10T10:00" };
  assert.equal(isPast(winter, new Date("2027-01-10T14:59:00Z")), false);
  assert.equal(isPast(winter, new Date("2027-01-10T15:00:00Z")), true);
});

test("upcoming drops past events, sorts by date and puts placeholders last", () => {
  const list = [
    { id: "placeholder", start: null },
    { id: "later", start: "2027-05-01" },
    { id: "past", start: "2027-04-01" },
    { id: "sooner", start: "2027-04-20T10:00" },
  ];
  assert.deepEqual(upcoming(list, now).map((e) => e.id), ["sooner", "later", "placeholder"]);
});

test("an event is listed from two months before its first day", () => {
  const listed = (start, time, end) => upcoming([{ start, end }], new Date(time)).length === 1;
  // Midnight in Dunwoody is 05:00Z in winter and 04:00Z in summer.
  assert.equal(listed("2027-10-09T10:00", "2027-08-09T03:59:00Z"), false);
  assert.equal(listed("2027-10-09T10:00", "2027-08-09T04:00:00Z"), true);
  // Across a new year, and from months with 31 days to shorter ones.
  assert.equal(listed("2027-01-15", "2026-11-15T04:59:00Z"), false);
  assert.equal(listed("2027-01-15", "2026-11-15T05:00:00Z"), true);
  assert.equal(listed("2027-04-30", "2027-02-28T04:59:00Z"), false);
  assert.equal(listed("2027-04-30", "2027-02-28T05:00:00Z"), true);
  // A long event stays listed after it has started.
  assert.equal(listed("2027-01-01", "2027-04-10T16:00:00Z", "2027-06-01"), true);
});

test("a complete verified event passes", () => {
  assert.equal(check("events", event), "");
  assert.equal(check("events", { ...event, start: "2027-04-10", end: "2027-04-10" }), "");
});

test("events, programs and shops need a source link and last checked date", () => {
  for (const type of ["events", "programs", "shops", "groups"]) {
    const problems = check(type, { id: "x", status: "verified", title: "X" });
    assert.match(problems, /missing sourceUrl/);
    assert.match(problems, /missing lastChecked/);
  }
});

test("bad dates and links are caught", () => {
  assert.match(check("events", { ...event, start: "2027-02-30T09:00" }), /isn't a real date/);
  assert.match(check("events", { ...event, end: "2027-04-10T08:00" }), /ends before it starts/);
  assert.match(check("events", { ...event, lastChecked: "2027-04-11" }), /in the future/);
  assert.match(check("events", { ...event, sourceUrl: "example.com" }), /https/);
  assert.match(check("events", { ...event, city: "Paris" }), /not listed/);
  assert.match(check("events", { ...event, sorceUrl: "x" }), /doesn't use/);
});

test("only businesses that come to you can leave out the address", () => {
  const shop = {
    id: "s", status: "verified", title: "S", summary: "S", category: "solar", city: event.city,
    website: "https://example.com", sourceUrl: "https://example.com", lastChecked: event.lastChecked,
  };
  assert.equal(check("shops", shop), "");
  assert.match(check("shops", { ...shop, category: "secondhand" }), /missing address/);
  assert.match(check("shops", { ...shop, category: "repair" }), /Use one of/);
  assert.match(check("shops", { ...shop, links: [{ text: "not there", url: "https://example.org" }] }), /aren't in its summary/);
});

test("links need a web address, and social links go to the right site", () => {
  const link = { id: "l", status: "verified", title: "L", summary: "L", page: "learn", url: "https://example.com", lastChecked: event.lastChecked };
  assert.equal(check("links", { ...link, facebook: "https://www.facebook.com/example" }), "");
  assert.equal(check("links", { ...link, x: "https://x.com/example", youtube: "https://www.youtube.com/@example" }), "");
  assert.match(check("links", { ...link, url: undefined }), /missing url/);
  assert.match(check("links", { ...link, instagram: "https://www.facebook.com/example" }), /doesn't go to www.instagram.com/);
});

test("the B Corp mark links to the B Corp directory", () => {
  const shop = { id: "s", status: "verified", title: "S", summary: "S", category: "solar", city: "Dunwoody", website: "https://example.com", sourceUrl: "https://example.com", lastChecked: event.lastChecked };
  assert.equal(check("shops", { ...shop, bCorpUrl: "https://www.bcorporation.net/en-us/find-a-b-corp/company/example/" }), "");
  assert.match(check("shops", { ...shop, bCorpUrl: "https://example.com/b-corp" }), /B Corp directory/);
});

test("articles need a publication and a date that isn't in the future", () => {
  const article = {
    id: "test-article", status: "verified", title: "Test", summary: "Test", publication: "Test Times",
    published: "2027-04-09", region: "dunwoody", url: "https://example.com/article", lastChecked: "2027-04-09",
  };
  assert.equal(check("articles", article), "");
  assert.equal(check("articles", { ...article, region: "dunwoody", column: "crier-letters" }), "");
  assert.match(check("articles", { ...article, column: "crier-letters", region: "atlanta-and-beyond" }), /region must be dunwoody/);
  assert.match(check("articles", { ...article, publication: "" }), /missing publication/);
  assert.match(check("articles", { ...article, published: "2027-04-11" }), /published date in the future/);
  assert.match(check("articles", { ...article, region: "mars" }), /Use one of/);
  assert.match(check("articles", { ...article, region: "atlanta-and-beyond" }), /missing topic/);
  assert.equal(check("articles", { ...article, region: "atlanta-and-beyond", topic: "solar" }), "");
});

test("placeholders can't look like real listings", () => {
  const placeholder = { id: "p", status: "placeholder", title: "Placeholder event", summary: "x" };
  assert.equal(check("events", placeholder), "");
  assert.match(check("events", { ...placeholder, title: "Spring fair" }), /must start with/);
  assert.match(check("events", { ...placeholder, start: "2027-05-01" }), /can't have start/);
  assert.match(check("events", { ...event, title: "Placeholder event" }), /still titled/);
});

test("photos need permission and a real file", () => {
  const photo = { id: "g", status: "verified", title: "T", file: "a.jpg", alt: "A", credit: "C", permission: false };
  assert.match(check("gallery", photo), /permission/);
  assert.match(
    findProblems("gallery", [{ ...photo, permission: true }], { ...context, fileExists: () => false }).join(),
    /isn't in public\/gallery/,
  );
  const garden = { ...photo, summary: "S" };
  assert.match(check("spotlight", garden), /permission/);
  assert.equal(check("spotlight", { ...garden, permission: true }), "");
  assert.match(findProblems("spotlight", [], context).join(), /exactly one garden/);
  const linked = { ...photo, permission: true, title: "At the market.", links: [{ text: "Market", url: "http://example.org" }] };
  assert.match(check("gallery", linked), /aren't in its caption/);
  assert.match(check("gallery", linked), /full https/);
});

test("today is Dunwoody's date, not London's", () => {
  assert.equal(todayInDunwoody(new Date("2027-04-11T02:00:00Z")), "2027-04-10");
});
