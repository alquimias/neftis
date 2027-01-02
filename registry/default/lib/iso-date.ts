/**
 * Local calendar dates as `yyyy-mm-dd` strings, the shape a native
 * `type="date"` field reports and a filter keeps in its URL.
 */

/** The local day a `yyyy-mm-dd` string names, or undefined for anything else.
 *  Parsed from its own digits rather than `new Date(iso)`, which reads an
 *  unqualified ISO string as UTC midnight and can land on the previous day
 *  west of Greenwich. */
export function parseIsoDate(value: unknown): Date | undefined {
  if (typeof value !== 'string') return undefined;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return undefined;
  const [, year, month, day] = match;
  return new Date(Number(year), Number(month) - 1, Number(day));
}

/** A date's local day as `yyyy-mm-dd`, or "" for none. */
export function formatIsoDate(date: Date | undefined): string {
  if (!date) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
