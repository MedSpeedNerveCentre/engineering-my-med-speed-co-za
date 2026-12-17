import React from "react";

const dayLabel = (iso) =>
  new Date(iso).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });

const timeLabel = (iso, allDay) =>
  allDay
    ? "All day"
    : new Date(iso).toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });

export default function CalendarEventList({ events }) {
  const days = [];
  events.forEach((event) => {
    const key = event.start ? new Date(event.start).toDateString() : "unknown";
    const bucket = days.find((day) => day.key === key);
    if (bucket) bucket.events.push(event);
    else days.push({ key, events: [event] });
  });

  if (events.length === 0) {
    return <p className="py-6 text-center text-sm text-slate-400">Nothing scheduled in the next two weeks.</p>;
  }

  return (
    <div className="space-y-5">
      {days.map((day) => (
        <div key={day.key}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            {dayLabel(day.events[0].start)}
          </p>
          <div className="space-y-2">
            {day.events.map((event) => (
              <div key={event.id} className="flex gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
                <span className="w-16 shrink-0 pt-0.5 text-xs font-medium text-slate-500">
                  {timeLabel(event.start, event.allDay)}
                </span>
                <div className="min-w-0">
                  {event.link ? (
                    <a href={event.link} target="_blank" rel="noreferrer" className="block truncate text-sm font-medium text-slate-800 hover:underline">
                      {event.title}
                    </a>
                  ) : (
                    <p className="truncate text-sm font-medium text-slate-800">{event.title}</p>
                  )}
                  {event.location && <p className="truncate text-xs text-slate-400">{event.location}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}