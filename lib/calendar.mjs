// Builds the calendar file behind each event's "Add to calendar" link.
import { TIME_ZONE } from "./content-rules.mjs";

/**
 * Turns a Dunwoody local time like 2027-04-10T09:00 into calendar UTC time.
 * @param {string} local
 */
function toUtc(local) {
  const asUtc = new Date(`${local}:00Z`);
  const offsetAt = (/** @type {Date} */ date) => {
    const name = new Intl.DateTimeFormat("en-US", { timeZone: TIME_ZONE, timeZoneName: "longOffset" })
      .formatToParts(date)
      .find((part) => part.type === "timeZoneName")?.value;
    return Number(name?.slice(3, 6)) * 3_600_000; // "GMT-05:00" is -5 hours.
  };
  const guess = new Date(asUtc.getTime() - offsetAt(asUtc));
  const exact = new Date(asUtc.getTime() - offsetAt(guess));
  return exact.toISOString().replace(/[-:]|\.\d+/g, "");
}

/** @param {string} date */
function nextDay(date) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10).replaceAll("-", "");
}

/** @param {string} text */
function escape(text) {
  return text.replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, "\\n");
}

/**
 * Calendar files allow at most 75 bytes on a line.
 * @param {string} line
 */
function fold(line) {
  let out = "";
  let size = 0;
  for (const char of line) {
    const bytes = Buffer.byteLength(char);
    if (size + bytes > 74) {
      out += "\r\n ";
      size = 1;
    }
    out += char;
    size += bytes;
  }
  return out;
}

/**
 * @param {{id: string, title: string, summary: string, start: string, end?: string, city: string,
 *   place?: string, sourceUrl?: string, lastChecked?: string}} event
 */
export function calendarFile(event) {
  const { start, end } = event;
  const timed = start.length > 10;
  const when = timed
    ? [`DTSTART:${toUtc(start)}`, ...(end && end.length > 10 ? [`DTEND:${toUtc(end)}`] : [])]
    : [
        `DTSTART;VALUE=DATE:${start.replaceAll("-", "")}`,
        `DTEND;VALUE=DATE:${nextDay((end ?? start).slice(0, 10))}`, // The day after the last day.
        "TRANSP:TRANSPARENT", // Doesn't mark the whole day as busy.
      ];
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Dunwoody Green Guide//Events//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@dunwoody-green-guide`,
    `DTSTAMP:${(event.lastChecked ?? start.slice(0, 10)).replaceAll("-", "")}T000000Z`,
    ...when,
    `SUMMARY:${escape(event.title)}`,
    `LOCATION:${escape(event.city === "Online" ? `${event.place}` : `${event.place}, ${event.city}, GA`)}`,
    `DESCRIPTION:${escape(`${event.summary}\nCheck before you go: ${event.sourceUrl}`)}`,
    `URL:${event.sourceUrl}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}
