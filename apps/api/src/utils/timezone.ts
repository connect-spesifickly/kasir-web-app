// apps/api/src/utils/timezone.ts
// Utilities to compute local day/month/year boundaries as UTC instants.
// Use a fixed business timezone offset in hours to avoid server-local timezone drift.

export const TZ_OFFSET_HOURS = 7; // Default to UTC+7 (WIB - Asia/Jakarta)

// Convert local date string (YYYY-MM-DD) to [startUTC, endExclusiveUTC]
export function localDayRangeFromYMD(
  ymd: string,
  tzOffsetHours: number = TZ_OFFSET_HOURS
) {
  const [y, m, d] = ymd.split("-").map(Number);
  if (!y || !m || !d) throw new Error(`Invalid date: ${ymd}`);
  const start = new Date(Date.UTC(y, m - 1, d, -tzOffsetHours));
  const endExclusive = new Date(Date.UTC(y, m - 1, d + 1, -tzOffsetHours));
  return { start, endExclusive };
}

// Month range in local time as [startUTC, endExclusiveUTC]
export function localMonthRange(
  year: number,
  month1to12: number,
  tzOffsetHours: number = TZ_OFFSET_HOURS
) {
  if (month1to12 < 1 || month1to12 > 12) {
    throw new Error(`Invalid month: ${month1to12}. Expected 1..12`);
  }
  const start = new Date(Date.UTC(year, month1to12 - 1, 1, -tzOffsetHours));
  const endExclusive = new Date(Date.UTC(year, month1to12, 1, -tzOffsetHours));
  return { start, endExclusive };
}

// Year range in local time as [startUTC, endExclusiveUTC]
export function localYearRange(
  year: number,
  tzOffsetHours: number = TZ_OFFSET_HOURS
) {
  const start = new Date(Date.UTC(year, 0, 1, -tzOffsetHours));
  const endExclusive = new Date(Date.UTC(year + 1, 0, 1, -tzOffsetHours));
  return { start, endExclusive };
}
