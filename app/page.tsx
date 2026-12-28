import Link from "next/link";
import { connection } from "next/server";
import { EventList } from "@/components/event-list";
import { Meadow } from "@/components/meadow";
import { allEvents, allGuides, areaOf } from "@/lib/content";
import { upcoming } from "@/lib/content-rules.mjs";

export default async function Home() {
  await connection(); // Build this page for each visit, so past events are never shown.
  const events = upcoming(allEvents, new Date());
  const next = [
    ...events.filter((event) => areaOf(event.city) === "Dunwoody"),
    ...events.filter((event) => areaOf(event.city) !== "Dunwoody"),
  ].slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>A greener Dunwoody starts close to home</h1>
            <p>
              Find local events, plain-language guides, grants, and neighbors who are already working on it.
            </p>
            <p className="actions">
              <Link href="/events" className="button">
                See events
              </Link>
              <Link href="/get-involved">Get involved</Link>
            </p>
          </div>
          <Meadow />
        </div>
      </section>

      <section className="wrap section coming-up">
        <h2>Coming up</h2>
        <EventList events={next} />
        <p>
          <Link href="/events">All events</Link>
        </p>
      </section>

      <section className="band">
        <div className="wrap section">
          <h2>Learn the basics</h2>
          <ul className="guide-links">
            {allGuides.map((guide) => (
              <li key={guide.id}>
                <Link href={`/learn/${guide.id}`}>{guide.title}</Link>
                <p>{guide.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section two-up">
        <div>
          <h2>Find money and know the rules</h2>
          <p>Local, state and national programs, each with a link to its official page.</p>
          <p>
            <Link href="/policy-and-grants">Policy and grants</Link>
          </p>
        </div>
        <div>
          <h2>Buy better, close to home</h2>
          <p>Refilleries, thrift stores, sustainable goods, solar companies, regenerative landscapers and native plant nurseries, closest to Dunwoody first.</p>
          <p>
            <Link href="/local-shops">Green businesses</Link>
          </p>
        </div>
      </section>
    </>
  );
}
