export function getGoogleCalendarUrl(params: {
  title: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  details: string;
}): string {
  const dateStr = params.date ? params.date.replace(/-/g, "") : "";
  const timeStr = params.time ? params.time.replace(/:/g, "") : "";

  // Google Calendar requires dates in YYYYMMDDTHHmmSS format.
  // If no time is provided, use an all-day event format.
  const start = timeStr
    ? `${dateStr}T${timeStr}00`
    : `${dateStr}`;
  const end = timeStr
    ? `${dateStr}T${timeStr}00`
    : `${dateStr}`;

  const base = "https://calendar.google.com/calendar/render?action=TEMPLATE";
  const text = `&text=${encodeURIComponent(params.title)}`;

  // All-day events use dates format, timed events use dateTime format
  const dates = timeStr
    ? `&dates=${start}/${end}`
    : `&dates=${start}/${start}`;

  const location = `&location=${encodeURIComponent(
    [params.venue, params.address].filter(Boolean).join(", ")
  )}`;

  const details = `&details=${encodeURIComponent(params.details)}`;

  return `${base}${text}${dates}${location}${details}`;
}
