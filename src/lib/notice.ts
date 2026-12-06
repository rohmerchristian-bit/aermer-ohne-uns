// The notice bar ("aktueller_hinweis" in the settings sheet) hides itself once it is out of date:
// if the text names a day ("18.11." or "18.11.2026"), the bar disappears from the day after.
// The site is rebuilt every hour, so this happens without anyone touching the sheet.

/** Last day the notice refers to, or null if it names no date. With several dates, the latest counts. */
export function noticeDate(text: string, now: Date = new Date()): Date | null {
  let latest: Date | null = null;
  for (const m of text.matchAll(/\b(\d{1,2})\.(\d{1,2})\.(\d{4}|\d{2})?/g)) {
    const day = Number(m[1]);
    const month = Number(m[2]);
    if (day < 1 || day > 31 || month < 1 || month > 12) continue;
    let year = m[3] ? Number(m[3].length === 2 ? `20${m[3]}` : m[3]) : now.getFullYear();
    // Without a year: a date more than half a year ahead means last year (e.g. "18.11." read in January).
    if (!m[3] && new Date(year, month - 1, day).getTime() - now.getTime() > 183 * 864e5) year -= 1;
    const date = new Date(year, month - 1, day);
    if (!latest || date > latest) latest = date;
  }
  return latest;
}

/** True while the notice should be shown: no date in it, or that day has not passed yet. */
export function noticeCurrent(text: string | null, now: Date = new Date()): boolean {
  if (!text) return false;
  const date = noticeDate(text, now);
  if (!date) return true;
  const dayAfter = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  return now.getTime() < dayAfter.getTime();
}
