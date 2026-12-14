const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** "Nov 2026" / "July 2025" → Date (1st of that month); "Present" → today; otherwise null. */
export function parseMonth(s?: string): Date | null {
  if (!s) return null;
  if (/present|current|now/i.test(s)) return new Date();
  const m = s.trim().toLowerCase().match(/^([a-z]{3})[a-z]*\s+(\d{4})$/);
  if (!m) return null;
  const month = MONTHS.indexOf(m[1]);
  return month === -1 ? null : new Date(Number(m[2]), month, 1);
}

/** Months between two dates, counting both end months (LinkedIn's convention: Jan–Dec = 1 yr). */
export function monthsInclusive(start: Date, end: Date) {
  return (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1;
}

/** 18 → "1 yr 6 mos", 7 → "7 mos", 12 → "1 yr". */
export function formatMonths(total: number) {
  const y = Math.floor(total / 12);
  const m = total % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`);
  if (m) parts.push(`${m} mo${m > 1 ? 's' : ''}`);
  return parts.join(' ') || '1 mo';
}

/** Duration label for a "start – end" range, or '' if either date can't be read. */
export function durationLabel(start: string, end: string) {
  const s = parseMonth(start);
  const e = parseMonth(end);
  return s && e ? formatMonths(monthsInclusive(s, e)) : '';
}

/** Total span from the earliest start to the latest end across roles (overlaps counted once). */
export function totalSpan(roles: { start: string; end: string }[]) {
  const starts = roles.map((r) => parseMonth(r.start)).filter(Boolean) as Date[];
  const ends = roles.map((r) => parseMonth(r.end)).filter(Boolean) as Date[];
  if (!starts.length || !ends.length) return '';
  const first = new Date(Math.min(...starts.map((d) => d.getTime())));
  const last = new Date(Math.max(...ends.map((d) => d.getTime())));
  return formatMonths(monthsInclusive(first, last));
}
