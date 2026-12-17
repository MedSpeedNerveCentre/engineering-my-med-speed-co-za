import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { CalendarDays, Loader2 } from "lucide-react";
import CalendarEventList from "@/components/calendar/CalendarEventList";

export default function CalendarAgenda() {
  const [status, setStatus] = useState("loading");
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");

  const loadEvents = async () => {
    try {
      const response = await base44.functions.invoke("googleCalendarAgenda", { days: 14 });
      setEvents(response.data?.events || []);
      setStatus("connected");
    } catch (err) {
      const code = err?.response?.status;
      if (code === 409) setStatus("disconnected");
      else if (code === 401) setStatus("signedOut");
      else {
        setError(err?.response?.data?.error || "Could not load your calendar.");
        setStatus("error");
      }
    }
  };

  useEffect(() => {
    base44.auth.isAuthenticated().then((authed) => {
      if (authed) loadEvents();
      else setStatus("signedOut");
    });
  }, []);

  return (
    <section className="mt-12 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
          <CalendarDays className="h-4 w-4" /> Appointments &amp; deadlines
        </h2>
        {status === "connected" && (
          <button onClick={loadEvents} className="text-xs text-slate-400 transition-colors hover:text-slate-600">
            Refresh
          </button>
        )}
      </div>

      {status === "loading" && (
        <div className="flex justify-center py-6">
          <Loader2 className="h-5 w-5 animate-spin text-slate-300" />
        </div>
      )}

      {status === "signedOut" && (
        <div className="space-y-3 py-2">
          <p className="text-sm text-slate-500">Sign in to see the calendar here.</p>
          <Button onClick={() => base44.auth.redirectToLogin()} className="h-10 rounded-xl bg-slate-900 hover:bg-slate-800">
            Sign in
          </Button>
        </div>
      )}

      {status === "disconnected" && (
        <p className="py-4 text-sm text-slate-400">
          Google Calendar isn't connected yet. Once it is, appointments and deadlines appear here.
        </p>
      )}

      {status === "error" && (
        <div className="space-y-3 py-2">
          <p className="text-sm text-red-500">{error}</p>
          <Button onClick={loadEvents} variant="ghost" className="h-10 rounded-xl text-slate-600">
            Try again
          </Button>
        </div>
      )}

      {status === "connected" && <CalendarEventList events={events} />}
    </section>
  );
}