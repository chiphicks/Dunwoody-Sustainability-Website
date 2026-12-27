import { Item, Source } from "@/components/ui";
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

export function EventList({ events }: { events: SiteEvent[] }) {
  if (events.length === 0) {
    return <p className="empty">No upcoming events here right now. New ones are added as we confirm them.</p>;
  }
  return (
    <ul className="cards">
      {events.map((event) => (
        <Item
          key={event.id}
          id={event.id}
          title={event.title}
          placeholder={event.status === "placeholder"}
          label={event.city}
          badge={event.start && <DateBadge start={event.start} />}
        >
          {event.start && (
            <p className="when">
              <time dateTime={event.start}>{formatWhen(event.start, event.end)}</time>
            </p>
          )}
          {event.place && (
            <p>
              {event.place}. Hosted by {event.organizer}.
            </p>
          )}
          <p>{event.summary}</p>
          {event.start && (
            <p>
              <a href={`/events/${event.id}/calendar.ics`} aria-label={`Add to calendar: ${event.title}`}>
                Add to calendar
              </a>
            </p>
          )}
          <Source url={event.sourceUrl} checked={event.lastChecked} />
        </Item>
      ))}
    </ul>
  );
}
