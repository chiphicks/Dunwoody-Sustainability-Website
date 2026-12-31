import { Item } from "@/components/ui";
import type { SiteEvent } from "@/lib/content";
import { formatDate, formatWhen } from "@/lib/dates";

/** A small calendar block. The full date is written out below it, so screen readers skip this one. */
function DateBadge({ start }: { start: string }) {
  return (
    <div className="date-badge" aria-hidden="true">
      <span>{formatDate(start, { month: "short" })}</span>
      <strong>{formatDate(start, { day: "numeric" })}</strong>
    </div>
  );
}

/** The place and city on one line. An online event's place already says it's online. */
function where({ place, city }: SiteEvent) {
  return city === "Online" && place ? place : [place, city].filter(Boolean).join(", ");
}

export function EventList({ events }: { events: SiteEvent[] }) {
  if (events.length === 0) {
    return <p className="empty">Nothing here in the next two months yet. New events are added as we confirm them.</p>;
  }
  return (
    <ul className="cards">
      {events.map((event) => (
        <Item
          key={event.id}
          id={event.id}
          title={event.title}
          href={event.sourceUrl}
          placeholder={event.status === "placeholder"}
          badge={event.start && <DateBadge start={event.start} />}
        >
          {event.start && (
            <p className="when">
              <time dateTime={event.start}>{formatWhen(event.start, event.end)}</time>
            </p>
          )}
          {where(event) && <p>{where(event)}</p>}
          <p>{event.summary}</p>
        </Item>
      ))}
    </ul>
  );
}
