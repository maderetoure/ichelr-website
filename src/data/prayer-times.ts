// Prayer start times for Little Rock, calculated with the ISNA method and standard (Shafi'i) Asr,
// the settings that match IslamicFinder's Little Rock listing to within a minute or two.
// Used at build time and again in the visitor's browser, so the page always shows today.
import { CalculationMethod, Coordinates, PrayerTimes } from 'adhan';
import { prayer } from './site';

const TZ = 'America/Chicago';
const LITTLE_ROCK = new Coordinates(34.7465, -92.2896);

export function prayerDay(now = new Date()) {
  // Little Rock's calendar date, wherever the visitor (or build server) is.
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)!.value);
  const t = new PrayerTimes(LITTLE_ROCK, new Date(get('year'), get('month') - 1, get('day')), CalculationMethod.NorthAmerica());
  const time = (d: Date) => d.toLocaleTimeString('en-US', { timeZone: TZ, hour: 'numeric', minute: '2-digit' });
  const begins: Record<string, Date> = { Fajr: t.fajr, Dhuhr: t.dhuhr, Asr: t.asr, Maghrib: t.maghrib, Isha: t.isha };
  const friday = now.toLocaleDateString('en-US', { timeZone: TZ, weekday: 'short' }) === 'Fri';
  const minutes = (clock: string) => { const [, h, m, half] = clock.match(/(\d+):(\d+)\s*([AP])M/)!; return (Number(h) % 12 + (half === 'P' ? 12 : 0)) * 60 + Number(m); };
  // When the congregation begins: minutes after the athan, or the Jumuah time on Fridays
  const wait = (n: string, d: Date) => friday && n === 'Dhuhr' ? minutes(prayer.jumuah) - minutes(time(d)) : prayer.iqamahAfter[n];
  const each = (f: (name: string, d: Date) => string) => Object.fromEntries(Object.entries(begins).map(([n, d]) => [n, f(n, d)])) as Record<string, string>;
  return {
    date: now.toLocaleDateString('en-US', { timeZone: TZ, weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
    times: each((_, d) => time(d)),
    starts: Object.fromEntries(Object.entries(begins).map(([n, d]) => [n, new Date(d.getTime() + wait(n, d) * 60_000)])) as Record<string, Date>,
    next: Object.keys(begins).find((n) => begins[n] > now) ?? null, // null after Isha
    // On Fridays Jumuah takes the place of the Dhuhr congregation.
    iqamah: each((n, d) => friday && n === 'Dhuhr' ? `Jumuah ${prayer.jumuah}` : `Iqamah ${time(new Date(d.getTime() + prayer.iqamahAfter[n] * 60_000))}`),
  };
}

// The next congregation at the masjid. A prayer stays "next" until its iqamah; after Isha it is tomorrow's Fajr.
export function nextAtMasjid(now = new Date()) {
  for (const ahead of [0, 1]) {
    const at = new Date(now.getTime() + ahead * 86_400_000);
    const day = prayerDay(at);
    const name = Object.keys(day.starts).find((n) => day.starts[n] > now);
    if (name) return { name, tomorrow: ahead === 1, athan: day.times[name], iqamah: day.iqamah[name] };
  }
}
