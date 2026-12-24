// Prayer start times for Little Rock, calculated with the ISNA method and standard (Shafi'i) Asr,
// the settings that match IslamicFinder's Little Rock listing to within a minute or two.
// Used at build time and again in the visitor's browser, so the page always shows today.
import { CalculationMethod, Coordinates, PrayerTimes } from 'adhan';

const TZ = 'America/Chicago';
const LITTLE_ROCK = new Coordinates(34.7465, -92.2896);

export function prayerDay(now = new Date()) {
  // Little Rock's calendar date, wherever the visitor (or build server) is.
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)!.value);
  const t = new PrayerTimes(LITTLE_ROCK, new Date(get('year'), get('month') - 1, get('day')), CalculationMethod.NorthAmerica());
  const time = (d: Date) => d.toLocaleTimeString('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit' });
  return {
    date: now.toLocaleDateString('en-US', { timeZone: TZ, weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
    times: { Fajr: time(t.fajr), Dhuhr: time(t.dhuhr), Asr: time(t.asr), Maghrib: time(t.maghrib), Isha: time(t.isha) } as Record<string, string>,
  };
}
