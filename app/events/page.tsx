import type { Metadata } from "next";
import Link from "next/link";
import { EventList } from "@/components/event-list";
import { BandArt } from "@/components/band-art";
import { LastChecked, PageHeader } from "@/components/ui";
import { allEvents, areaName, areaOf, site } from "@/lib/content";
import { upcoming } from "@/lib/content-rules.mjs";

export const metadata: Metadata = { title: "Events" };

const AREAS = Object.keys(site.cities);

// Reading the ?area= filter also makes Next.js build this page for each visit,
// so past events are never shown.
export default async function Events({ searchParams }: PageProps<"/events">) {
  const { area } = await searchParams;
  const selected = AREAS.find((name) => name.toLowerCase() === area);
  const events = upcoming(allEvents, new Date());
  const shown = events.filter((event) => !selected || areaOf(event.city) === selected);

  return (
    <>
      <PageHeader title="Green Events Near You" art={<BandArt scene="events" />}>
        Discover and join upcoming sustainability-related events in and around Dunwoody. Check the organizer&apos;s page before you go
      </PageHeader>
      <div className="wrap section">
        <nav aria-label="Filter events by area" className="filters">
          {AREAS.map((name) => (
            <Link
              key={name}
              href={`/events?area=${name.toLowerCase()}`}
              aria-current={selected === name ? "true" : undefined}
            >
              {areaName(name)}
            </Link>
          ))}
        </nav>
        <p>
          {selected && (
            <>
              <Link href="/events">Show events in all areas</Link>
              <br />
            </>
          )}
          Want to help year-round? <Link href="/get-involved">Get Involved</Link>
        </p>
        {AREAS.filter((name) => !selected || name === selected).map((name) => (
          <section key={name}>
            <h2>{areaName(name)}</h2>
            {name === "Nearby" && <p className="one-line">{site.cities.Nearby.join(", ")}</p>}
            {name === "Elsewhere" && <p>Includes online events</p>}
            <EventList events={shown.filter((event) => areaOf(event.city) === name)} />
          </section>
        ))}
        <LastChecked items={shown} />
      </div>
    </>
  );
}
