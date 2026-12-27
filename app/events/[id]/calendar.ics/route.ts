import { calendarFile } from "@/lib/calendar.mjs";
import { allEvents } from "@/lib/content";

export async function GET(_request: Request, { params }: RouteContext<"/events/[id]/calendar.ics">) {
  const { id } = await params;
  const event = allEvents.find((item) => item.id === id);
  if (!event?.start) return new Response("Event not found", { status: 404 });

  return new Response(calendarFile({ ...event, start: event.start }), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${event.id}.ics"`,
    },
  });
}
