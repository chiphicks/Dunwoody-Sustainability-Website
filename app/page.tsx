import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { EventList } from "@/components/event-list";
import { Meadow } from "@/components/meadow";
import { LastChecked } from "@/components/ui";
import { allEvents, allGuides, areaOf, site } from "@/lib/content";
import { upcoming } from "@/lib/content-rules.mjs";
import portrait from "@/public/about/anne-hicks-roof.jpg";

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
            <h1>A greener Dunwoody starts with each of us</h1>
            <p>
              Learn how to live more sustainably at home, shop locally and sustainably, and speak up for the issues you
              care about. Small steps by each of us add up to a healthier environment for all of us.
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

      <section className="wrap creator">
        <Image src={portrait} alt="" sizes="96px" />
        <div>
          <p>Created by your Dunwoody neighbor, {site.contact.fullName}</p>
          <p>
            <Link href="/about-me">About {site.contact.name}</Link>
          </p>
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
        <LastChecked items={next} />
      </section>
    </>
  );
}
