// The When field: display text and sort key (spec §14.1, plan §6).
import type { Entry } from './entries';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MID_MONTH = { spring: 4, summer: 7, fall: 10, winter: 1 };

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

// 2026 · Summer 2026 · August 2026 · August 6, 2026. Short form uses "Aug" (river rows).
export function whenText(e: Entry, short = false): string {
  const { year, season, month, day } = e.data;
  if (month) {
    const name = short ? MONTHS[month - 1].slice(0, 3) : MONTHS[month - 1];
    return day ? `${name} ${day}, ${year}` : `${name} ${year}`;
  }
  if (season) return `${cap(season)} ${year}`;
  return String(year);
}

export function sortKey(e: Entry): number {
  const { year, season, month, day } = e.data;
  // Month-only sorts after the dated entries of that month (spec §14.1: "August 6 → August → Summer").
  if (month) return year * 10000 + month * 100 + (day ?? 0);
  if (season) return year * 10000 + MID_MONTH[season] * 100 + 98;
  return year * 10000;
}

// Newest first; ties by date added, newest first; then by slug so the order never shifts between builds.
export const byWhen = (a: Entry, b: Entry) =>
  sortKey(b) - sortKey(a) || b.data.added.getTime() - a.data.added.getTime() || a.id.localeCompare(b.id);
