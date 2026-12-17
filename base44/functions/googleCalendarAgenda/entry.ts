import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';

export default async function (req: Request): Promise<Response> {
  const reply = (body: object, status: number) =>
    Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

  if (req.method !== 'POST') return reply({ error: 'Method not allowed' }, 405);

  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth
      .me()
      .catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return reply({ error: 'Unauthorized' }, 401);
    if (user.role !== 'admin') return reply({ error: 'Forbidden' }, 403);

    const { days } = await req.json().catch(() => ({}));
    const windowDays = Math.min(Math.max(Number(days) || 14, 1), 60);

    // The app's Google Calendar connection; no token means it is not authorized yet.
    const connection = await base44.asServiceRole.connectors
      .getConnection('googlecalendar')
      .catch(() => null);
    if (!connection?.accessToken) return reply({ error: 'Calendar not connected' }, 409);

    const timeMin = new Date().toISOString();
    const timeMax = new Date(Date.now() + windowDays * 86400000).toISOString();
    const url =
      'https://www.googleapis.com/calendar/v3/calendars/primary/events' +
      `?singleEvents=true&orderBy=startTime&maxResults=50` +
      `&timeMin=${encodeURIComponent(timeMin)}&timeMax=${encodeURIComponent(timeMax)}`;

    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${connection.accessToken}` },
      signal: AbortSignal.timeout(10000),
    });
    if (res.status === 401 || res.status === 403) return reply({ error: 'Calendar not connected' }, 409);
    if (!res.ok) return reply({ error: 'Google Calendar is unavailable right now.' }, 502);

    const data = await res.json();
    const events = (data.items || [])
      .filter((item) => item.status !== 'cancelled')
      .map((item) => ({
        id: item.id,
        title: item.summary || '(No title)',
        start: item.start?.dateTime || item.start?.date || null,
        end: item.end?.dateTime || item.end?.date || null,
        allDay: Boolean(item.start?.date),
        location: item.location || '',
        link: item.htmlLink || '',
      }));

    return reply({ connected: true, events }, 200);
  } catch (error) {
    return reply({ error: (error as { message?: string })?.message || 'Calendar unavailable' }, 500);
  }
}