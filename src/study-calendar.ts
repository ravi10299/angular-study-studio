const dayLength = 86_400_000;
const studyTimeZone = 'Asia/Kolkata';
const keyFormatter = new Intl.DateTimeFormat('en-GB', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone: studyTimeZone,
});
const labelFormatter = new Intl.DateTimeFormat('en-IN', {
  weekday: 'short', day: 'numeric', month: 'short', timeZone: studyTimeZone,
});

export function studyDateKey(now: Date): string {
  const parts = Object.fromEntries(keyFormatter.formatToParts(now).map(part => [part.type, part.value]));
  return parts['year'] + '-' + parts['month'] + '-' + parts['day'];
}

export function studyDateLabel(date: string): string {
  return labelFormatter.format(new Date(date + 'T00:00:00+05:30'));
}

export function daysBetween(start: string, end: string): number {
  const from = Date.parse(start + 'T00:00:00Z');
  const to = Date.parse(end + 'T00:00:00Z');
  return (to - from) / dayLength;
}

export function nextStudyDate(date: string): string {
  const midnight = Date.parse(date + 'T00:00:00Z');
  return new Date(midnight + dayLength).toISOString().slice(0, 10);
}

export function millisecondsUntilNextStudyDay(now: Date): number {
  const startOfDay = Date.parse(studyDateKey(now) + 'T00:00:00+05:30');
  return startOfDay + dayLength - now.getTime();
}
