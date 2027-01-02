// The rules every content file must follow, plus the date logic that hides past
// events and ones more than two months away. The website, the content check and the tests all use this one file.

export const TIME_ZONE = "America/New_York";

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;

/** Today's date in Dunwoody, as YYYY-MM-DD. */
export function todayInDunwoody(/** @type {Date} */ now) {
  return localParts(now).slice(0, 10);
}

function localParts(/** @type {Date} */ date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: TIME_ZONE,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}

/**
 * When an event stops being listed, as Dunwoody local time. An event with no
 * end time, or with only a date, stays listed until the end of that day.
 * @param {{start?: string | null, end?: string | null}} event
 */
function endsAt(event) {
  const last = event.end ?? event.start;
  return last ? `${last.slice(0, 10)}T${event.end?.slice(11) || "24:00"}` : null;
}

/**
 * True once an event is over. Both sides are Dunwoody local times written the
 * same way, so comparing them as text also handles daylight saving time.
 * @param {{start?: string | null, end?: string | null}} event
 * @param {Date} now
 */
export function isPast(event, now) {
  const end = endsAt(event);
  return end !== null && end <= localParts(now);
}

/**
 * The first day an event is listed: two months before it starts, or the last
 * day of that month when it is shorter (April 30 gives February 28).
 * @param {string} start
 */
function listedFrom(start) {
  const [year, month, day] = start.slice(0, 10).split("-").map(Number);
  const lastDay = new Date(Date.UTC(year, month - 2, 0)).getUTCDate();
  return new Date(Date.UTC(year, month - 3, Math.min(day, lastDay))).toISOString().slice(0, 10);
}

/**
 * Events to list now, soonest first: not over, and starting within two months.
 * Placeholders have no date, so they go last.
 * @template {{start?: string | null, end?: string | null}} T
 * @param {T[]} events
 * @param {Date} now
 * @returns {T[]}
 */
export function upcoming(events, now) {
  return events
    .filter((event) => !isPast(event, now) && (!event.start || listedFrom(event.start) <= todayInDunwoody(now)))
    .sort((a, b) => (a.start ?? "9999").localeCompare(b.start ?? "9999"));
}

/** @param {unknown} value */
function isRealDate(value) {
  if (typeof value !== "string") return false;
  if (!DATE.test(value) && !DATE_TIME.test(value)) return false;
  const parsed = new Date(`${value.slice(0, 10)}T${value.slice(11) || "00:00"}:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
}

/** @param {unknown} value */
function isWebAddress(value) {
  try {
    return new URL(String(value)).protocol === "https:";
  } catch {
    return false;
  }
}

const CHECKED = ["sourceUrl", "lastChecked"];

/** Fields each kind of item must have once verified, and may have. */
const SHAPES = {
  events: {
    required: ["title", "summary", "start", "city", "place", "organizer", ...CHECKED],
    optional: ["end"],
  },
  programs: {
    required: ["title", "summary", "level", "kind", "state", "appliesTo", ...CHECKED],
    optional: ["deadline", "links"],
  },
  shops: {
    required: ["title", "summary", "category", "city", "website", ...CHECKED],
    optional: ["address", "links", "logo", "bCorpUrl", "facebook", "instagram"], // Required below for places you visit.
  },
  groups: {
    required: ["title", "summary", "signUpUrl", ...CHECKED],
    optional: ["city", "links", "logo", "facebook", "instagram"],
  },
  links: {
    required: ["title", "summary", "page", "url", "lastChecked"],
    optional: ["dekalb", "links", "logo", "facebook", "instagram", "linkedin", "x", "youtube"],
  },
  articles: {
    required: ["title", "summary", "publication", "published", "region", "url", "lastChecked"],
    optional: ["topic", "column"], // Topic is required below for articles from outside Dunwoody.
  },
  gallery: {
    required: ["file", "alt", "permission"],
    optional: ["title", "links", "summary", "credit", "featured"], // Without a title, the page shows a caption placeholder.
  },
  spotlight: {
    required: ["title", "summary", "file", "alt", "permission"],
    optional: ["links", "credit"],
  },
  guides: {
    required: ["title", "summary", "sources", "lastChecked"],
    optional: [],
  },
};

const CHOICES = {
  level: ["local", "state", "national"],
  kind: ["grant", "incentive", "regulation", "plan"],
  state: ["open", "limited", "closed", "ended", "in effect", "proposed"],
  category: ["food and beverage", "lawn care", "native plant nurseries", "pickup services", "refillery", "secondhand", "solar"],
  page: ["learn", "native-plants", "composting", "recycling", "energy-efficiency", "electric-vehicles", "solar", "policy-and-grants", "news-and-stories"],
  region: ["dunwoody", "atlanta-and-beyond"],
  column: ["crier-letters", "aha-connection"],
  topic: ["native-plants", "composting", "recycling", "energy-efficiency", "electric-vehicles", "solar"],
};

/** Fields a placeholder may not fill in, so it can't pass for a real listing. */
const REAL_ONLY = [
  "start", "end", "place", "organizer", "address", "website", "signUpUrl", "url", "facebook", "instagram", "linkedin", "x", "youtube",
  "publication", "published", "deadline", "file", "logo", "credit", "sources", ...CHECKED,
];

/**
 * Checks one content file and returns a list of problems in plain English.
 * @param {keyof typeof SHAPES} type
 * @param {Record<string, any>[]} items
 * @param {{cities: string[], now: Date, fileExists?: (name: string) => boolean}} context
 * @returns {string[]}
 */
export function findProblems(type, items, { cities, now, fileExists = () => true }) {
  /** @type {string[]} */
  const problems = [];
  const shape = SHAPES[type];
  const known = ["id", "status", ...shape.required, ...shape.optional];
  const seen = new Set();

  for (const [index, item] of items.entries()) {
    const say = (/** @type {string} */ text) =>
      problems.push(`${type}: "${item.id ?? `item ${index + 1}`}" ${text}`);

    if (!/^[a-z0-9-]+$/.test(item.id ?? "")) say("needs an id made of lowercase letters, numbers and dashes");
    if (seen.has(item.id)) say("uses an id that another item already has");
    seen.add(item.id);

    for (const key of Object.keys(item)) {
      if (!known.includes(key)) say(`has a field this site doesn't use: ${key}`);
    }
    for (const [key, allowed] of Object.entries(CHOICES)) {
      if (key in item && !allowed.includes(item[key])) say(`has ${key} "${item[key]}". Use one of: ${allowed.join(", ")}`);
    }
    if (item.city != null && !cities.includes(item.city)) say(`has city "${item.city}", which is not listed in content/site.json`);

    if (item.status === "placeholder") {
      if (!item.title?.startsWith("Placeholder") && type !== "guides") say('is a placeholder, so its title must start with "Placeholder"');
      for (const key of REAL_ONLY) {
        if (item[key] != null) say(`is a placeholder, so it can't have ${key}`);
      }
      continue;
    }
    if (item.status !== "verified") {
      say('needs a status of "verified" or "placeholder"');
      continue;
    }

    for (const key of shape.required) {
      if (item[key] == null || item[key] === "") say(`is missing ${key}`);
    }
    if (/placeholder/i.test(item.title ?? "")) say("is marked verified but is still titled as a placeholder");
    for (const key of ["sourceUrl", "website", "signUpUrl", "url", "facebook", "instagram", "linkedin", "x", "youtube"]) {
      if (item[key] && !isWebAddress(item[key])) say(`has a ${key} that isn't a full https:// address`);
    }
    for (const key of ["start", "end"]) {
      if (item[key] && !isRealDate(item[key])) say(`has a ${key} that isn't a real date like 2027-04-10T09:00 or 2027-04-10`);
    }
    if (item.end && item.start && endsAt(item) <= item.start) say("ends before it starts");
    for (const key of ["lastChecked", "deadline", "published"]) {
      if (item[key] && !(DATE.test(item[key]) && isRealDate(item[key]))) say(`has a ${key} that isn't a real date like 2027-04-10`);
    }
    for (const key of ["lastChecked", "published"]) {
      if (item[key] > todayInDunwoody(now)) say(`has a ${key} date in the future`);
    }
    if (type === "shops" && !["solar", "lawn care", "pickup services"].includes(item.category) && !item.address) say("is missing address");
    if (type === "articles" && item.region === "atlanta-and-beyond" && !item.topic) say("is missing topic");
    if (item.column && item.region !== "dunwoody") say("has a column, so its region must be dunwoody");
    for (const key of ["facebook", "instagram", "linkedin", "x", "youtube"]) {
      const host = key === "x" ? "x.com" : `www.${key}.com`;
      if (isWebAddress(item[key]) && new URL(item[key]).hostname !== host) say(`has a ${key} link that doesn't go to ${host}`);
    }
    if (type === "guides") {
      if (!Array.isArray(item.sources) || item.sources.length === 0) say("needs at least one source");
      else if (!item.sources.every((s) => s.title && isWebAddress(s.url))) say("has a source without a title or a full https:// address");
    }
    if (item.bCorpUrl && !item.bCorpUrl.startsWith("https://www.bcorporation.net/en-us/find-a-b-corp/company/")) {
      say("has a bCorpUrl that isn't its page in the B Corp directory");
    }
    if (item.logo && !fileExists(`logos/${item.logo}`)) say(`points to a logo that isn't in public/logos: ${item.logo}`);
    if (type === "gallery" || type === "spotlight") {
      if (item.permission !== true) say("needs permission set to true before the photo can be published");
      if (item.file && !fileExists(`gallery/${item.file}`)) say(`points to a photo that isn't in public/gallery: ${item.file}`);
    }
    if (["gallery", "spotlight", "programs", "shops", "groups", "links"].includes(type)) {
      const [name, text] = type === "gallery" ? ["caption", item.title] : ["summary", item.summary];
      for (const link of item.links ?? []) {
        if (!link.text || !text?.includes(link.text)) say(`has a link for words that aren't in its ${name}: ${link.text}`);
        if (!isWebAddress(link.url)) say(`has a ${name} link that isn't a full https:// address: ${link.url}`);
      }
    }
  }
  if (type === "spotlight" && items.length !== 1) problems.push("spotlight: needs exactly one garden");
  return problems;
}
