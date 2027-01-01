import type { Metadata } from "next";
import Link from "next/link";
import { BandArt } from "@/components/band-art";
import { SearchBox } from "@/components/search";
import { PageHeader, PlaceholderTag } from "@/components/ui";
import { aboutText, allArticles, allEvents, allGroups, allGuides, allLinks, allPrograms, allShops, guideText, PICTURE, site } from "@/lib/content";
import { upcoming } from "@/lib/content-rules.mjs";
import { formatDate, formatWhen } from "@/lib/dates";
import { search } from "@/lib/search.mjs";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

type Entry = {
  href: string;
  title: string;
  summary: string;
  label: string;
  text: string; // Everything besides the title that a search can match.
  placeholder?: boolean;
};

const GUIDE_IDS = new Set(allGuides.map(({ id }) => id));

const join = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(", ");

async function allEntries(): Promise<Entry[]> {
  const { role } = site.contact;
  const guides = await Promise.all(
    allGuides.map(async (guide) => ({
      ...guide,
      text: guide.status === "verified" ? (await guideText(guide.id)).replace(new RegExp(PICTURE, "gm"), "") : "",
    })),
  );
  const pages = [
    { href: "/learn", title: "Learn", summary: "Practical environmental sustainability guidance for homes, landscapes and businesses in Dunwoody." },
    { href: "/events", title: "Events", summary: "What's coming up in Dunwoody, nearby cities, elsewhere in Georgia and online." },
    { href: "/get-involved", title: "Get Involved", summary: "Year-round ways to volunteer, speak up and take part near Dunwoody." },
    { href: "/local-shops", title: "Green Businesses", summary: "Refilleries, farmers markets, pickup services, coffee, thrift stores, solar companies, lawn care and native plant nurseries." },
    { href: "/policy-and-grants", title: "Policy & Grants", summary: "Laws, regulations, ordinances, guidelines and grant opportunities affecting the environment." },
    { href: "/news-and-stories", title: "News & Stories", summary: "Recent articles about sustainability in Dunwoody, metro Atlanta and beyond." },
    { href: "/gallery", title: "Gallery", summary: "A collection of Anne's photos from recent sustainability events." },
    { href: "/about-me", title: "About Anne", summary: `${role}. Contact and email.`, text: await aboutText() },
  ];

  return [
    ...guides.map(({ id, title, summary, status, text }) => ({
      href: `/learn/${id}`, title, summary, label: "Guide", text: `${summary} ${text}`,
      placeholder: status === "placeholder",
    })),
    ...upcoming(allEvents, new Date()).map((event) => ({
      href: `/events#${event.id}`,
      title: event.title,
      summary: event.summary,
      label: join("Event", event.city, event.start && formatWhen(event.start, event.end)),
      text: `event ${event.summary} ${event.city} ${event.place} ${event.organizer}`,
      placeholder: event.status === "placeholder",
    })),
    ...allPrograms.map((program) => ({
      href: `/policy-and-grants#${program.id}`,
      title: program.title,
      summary: program.summary,
      label: `${program.kind ?? "Program"}: ${program.state ?? "not confirmed"}`,
      text: `${program.summary} ${program.kind} ${program.state} ${program.level} ${program.appliesTo}`,
      placeholder: program.status === "placeholder",
    })),
    ...allShops.map((shop) => ({
      href: `/local-shops#${shop.id}`,
      title: shop.title,
      summary: shop.summary,
      label: join("Business", shop.city),
      text: `shop business ${shop.summary} ${shop.category} ${shop.city} ${shop.address ?? ""}`,
      placeholder: shop.status === "placeholder",
    })),
    ...allGroups.map((group) => ({
      href: `/get-involved#${group.id}`,
      title: group.title,
      summary: group.summary,
      label: join("Group", group.city),
      text: `group ${group.summary} ${group.city ?? ""}`,
      placeholder: group.status === "placeholder",
    })),
    ...allLinks.map((link) => ({
      href: `/${GUIDE_IDS.has(link.page) ? "learn/" : ""}${link.page}#${link.id}`,
      title: link.title,
      summary: link.summary,
      label: { "policy-and-grants": "Government office", "news-and-stories": "Local news" }[link.page] ?? "Who else to follow",
      text: `link ${link.page === "policy-and-grants" ? "government" : "group resource"} ${link.summary}`,
      placeholder: link.status === "placeholder",
    })),
    ...allArticles.map((article) => ({
      href: `/news-and-stories#${article.id}`,
      title: article.title,
      summary: article.summary,
      label: join("Article", article.publication, article.published && formatDate(article.published)),
      text: `news article ${article.summary} ${article.publication ?? ""}`,
      placeholder: article.status === "placeholder",
    })),
    ...pages.map((page) => ({ ...page, label: "Page", text: `${page.summary} ${page.text ?? ""}` })),
  ];
}

// Reading the search words makes Next.js build this page for each visit, so
// past events are never found.
export default async function Search({ searchParams }: PageProps<"/search">) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : (q ?? "")).trim().slice(0, 100);
  const results = search(await allEntries(), query);

  return (
    <>
      <PageHeader title="Search" art={<BandArt scene="search" />}>
        {query
          ? `${results.length} ${results.length === 1 ? "result" : "results"} for “${query}”`
          : "Search the Dunwoody Green Guide"}
      </PageHeader>
      <div className="wrap section">
        <SearchBox query={query} />
        {query && results.length === 0 && (
          <p>
            Nothing matched. Try fewer or simpler words, or browse <Link href="/events">Events</Link>,{" "}
            <Link href="/learn">Learn</Link> or <Link href="/policy-and-grants">Policy &amp; Grants</Link>.
          </p>
        )}
        {results.length > 0 && (
          <ul className="rows">
            {results.map((result) => (
              <li key={result.href} className="item">
                {result.placeholder &&
                  (result.label === "Guide" ? (
                    <p className="placeholder-tag">Placeholder, guide not written yet</p>
                  ) : (
                    <PlaceholderTag />
                  ))}
                <h2 className="result-title">
                  <Link href={result.href}>{result.title}</Link>
                </h2>
                <p className="label">{result.label}</p>
                <p>{result.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
