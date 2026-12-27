import assert from "node:assert/strict";
import { test } from "node:test";
import { calendarFile } from "../lib/calendar.mjs";

// Made-up test data. None of it appears on the website.
const event = {
  id: "test-event", title: "Test, event", summary: "Test", start: "2027-01-09T09:00", end: "2027-01-09T12:00",
  city: "Dunwoody", place: "Test", sourceUrl: "https://example.com/event", lastChecked: "2027-01-01",
};

test("Dunwoody times are converted in winter and in summer", () => {
  assert.match(calendarFile(event), /DTSTART:20270109T140000Z\r\nDTEND:20270109T170000Z/);
  const summer = calendarFile({ ...event, start: "2027-07-09T09:00", end: "2027-07-09T12:00" });
  assert.match(summer, /DTSTART:20270709T130000Z\r\nDTEND:20270709T160000Z/);
});

test("times are right on the day the clocks change", () => {
  assert.match(calendarFile({ ...event, start: "2027-03-14T01:00", end: "2027-03-14T04:00" }),
    /DTSTART:20270314T060000Z\r\nDTEND:20270314T080000Z/);
});

test("an all-day event ends the day after its last day", () => {
  const oneDay = calendarFile({ ...event, start: "2027-01-31", end: undefined });
  assert.match(oneDay, /DTSTART;VALUE=DATE:20270131\r\nDTEND;VALUE=DATE:20270201/);
  assert.match(calendarFile({ ...event, start: "2026-12-29", end: "2027-01-30" }), /DTEND;VALUE=DATE:20270131/);
});

test("an unknown end time is left out, not guessed", () => {
  assert.doesNotMatch(calendarFile({ ...event, end: undefined }), /DTEND/);
});

test("punctuation is escaped and long lines are folded", () => {
  const file = calendarFile({ ...event, summary: "Long “quoted” text. ".repeat(20) });
  assert.match(file, /SUMMARY:Test\\, event/);
  assert.ok(file.split("\r\n").every((line) => Buffer.byteLength(line) <= 75));
});
