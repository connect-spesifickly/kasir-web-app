// apps/web/src/lib/date.ts
// Utilities for date input values using local browser time (avoid UTC drift)

export function toLocalDateInputValue(d: Date = new Date()): string {
  const tzOffsetMs = d.getTimezoneOffset() * 60000; // minutes -> ms
  return new Date(d.getTime() - tzOffsetMs).toISOString().slice(0, 10);
}
