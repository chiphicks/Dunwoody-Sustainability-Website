// Content dates are already Dunwoody local time, so they are formatted as
// written, with no time zone conversion.
function parse(value: string) {
  return new Date(`${value.slice(0, 10)}T${value.slice(11) || "00:00"}:00Z`);
}

export function formatDate(value: string, options?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    ...(options ?? { month: "long", day: "numeric", year: "numeric" }),
  }).format(parse(value));
}

const day = { weekday: "short", month: "short", day: "numeric", year: "numeric" } as const;
const time = { hour: "numeric", minute: "2-digit" } as const;

// Non-breaking spaces keep a time such as "9:00 AM" together on a narrow screen.
const formatTime = (value: string) => formatDate(value, time).replace(/\s/g, "\u00a0");

export function formatWhen(start: string, end?: string) {
  const from = formatDate(start, day);
  const startTime = start.length > 10 ? `, ${formatTime(start)}` : "";
  if (!end) return from + startTime;
  const endTime = end.length > 10 ? formatTime(end) : "";
  if (end.slice(0, 10) === start.slice(0, 10)) return from + startTime + (endTime && ` to ${endTime}`);
  return `${from}${startTime} to ${formatDate(end, day)}${endTime && `, ${endTime}`}`;
}
