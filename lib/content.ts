import { readFile } from "node:fs/promises";
import path from "node:path";
import articles from "@/content/articles.json";
import events from "@/content/events.json";
import gallery from "@/content/gallery.json";
import groups from "@/content/groups.json";
import guides from "@/content/guides.json";
import links from "@/content/links.json";
import programs from "@/content/programs.json";
import shops from "@/content/shops.json";
import siteFile from "@/content/site.json";
import spotlight from "@/content/spotlight.json";

type Base = { id: string; status: "verified" | "placeholder"; title: string; summary: string };
// Placeholders leave these out. The content check makes sure verified items have them.
type Sourced = { sourceUrl?: string; lastChecked?: string };
type Social = { facebook?: string; instagram?: string; linkedin?: string; x?: string; youtube?: string };

export type SiteEvent = Base & Sourced & {
  city: string;
  start?: string;
  end?: string;
  place?: string;
  organizer?: string;
};
export type Program = Base & Sourced & {
  level: "local" | "state" | "national";
  kind?: string;
  state?: string;
  appliesTo?: string;
  deadline?: string;
  links?: TextLink[];
};
export type Shop = Base & Sourced & { category: string; city?: string; address?: string; website?: string; links?: TextLink[]; logo?: string; bCorpUrl?: string } & Social;
export type Group = Base & Sourced & { city?: string; logo?: string; signUpUrl?: string; links?: TextLink[] } & Social;
export type PageLink = Base & Social & { page: string; dekalb?: boolean; links?: TextLink[]; logo?: string; url?: string; lastChecked?: string };
export type Article = Base & { publication?: string; published?: string; region: string; topic?: string; column?: "crier-letters" | "aha-connection"; url?: string; lastChecked?: string };
/** Words in a caption or summary that link to a website. */
export type TextLink = { text: string; url: string };
export type Photo = Pick<Base, "id" | "status"> & { title?: string; file?: string; alt?: string; credit?: string; links?: TextLink[]; featured?: boolean };
export type Spotlight = Base & Pick<Photo, "file" | "alt" | "credit" | "links">;
export type Guide = Base & { lastChecked?: string; sources?: { title: string; url: string }[] };
type Site = {
  name: string;
  tagline: string;
  launched: boolean;
  contact: { name: string; fullName: string; role: string; email: string; social: Record<string, string> };
  cities: Record<string, string[]>;
};

export const site = siteFile as Site;
export const allEvents = events as SiteEvent[];
export const allPrograms = programs as Program[];
export const allShops = shops as Shop[];
export const allGroups = groups as Group[];
export const allLinks = links as PageLink[];
/** Newest first. */
export const allArticles = (articles as Article[]).toSorted((a, b) => (b.published ?? "").localeCompare(a.published ?? ""));
export const allPhotos = gallery as Photo[];
export const allGuides = guides as Guide[];
/** The garden featured in the native plants article. The first one in the file shows. */
export const gardenSpotlight = (spotlight as Spotlight[])[0];

/** The links from links.json that belong on one page. */
export function linksFor(page: string) {
  return allLinks.filter((link) => link.page === page);
}

/** What the page calls each area in site.json. */
export function areaName(area: string) {
  return { Nearby: "Nearby Cities", Elsewhere: "Elsewhere in Georgia" }[area] ?? area;
}

export function areaOf(city: string) {
  return Object.keys(site.cities).find((area) => site.cities[area].includes(city));
}

/** A line with just a name in double brackets, such as [[tree-benefits]], shows that picture there in a guide. */
export const PICTURE = /^\[\[([a-z-]+)\]\]$/m;

export function guideText(id: string) {
  return readFile(path.join(process.cwd(), "content", "guides", `${id}.md`), "utf8");
}

/** The profile on the About Anne page. Empty until it has been written. */
export function aboutText() {
  return readFile(path.join(process.cwd(), "content", "about.md"), "utf8");
}
