// Announcements, newest first. Each one disappears by itself after its `until` date (Little Rock time).
// With none left, the homepage section disappears too.
// top: also shows it in a bar at the top of every page. 'alert' is yellow (closed for ice, a changed time, janazah);
// 'news' is navy and gold (Ramadan is here, Eid Mubarak). from: optional first day, so it can be set up ahead of time.
export type Announcement = { label: string; title: string; text: string; href?: string; cta?: string; until: string; from?: string; top?: 'alert' | 'news' };

export const announcements: Announcement[] = [
  { label: 'Prayer', title: 'Iqamah times are now on the website', text: 'Athan and iqamah times for all five prayers are updated every day.', href: '/visit/', cta: 'See prayer times', until: '2027-01-31' },
  { label: 'Ramadan', title: 'Ramadan schedule', text: 'Taraweeh, iftar and Eid prayer times will be posted here before Ramadan begins.', until: '2027-02-07' },
  { label: 'Fundraiser', title: 'Seats are open for the 100 Muslim Men/Imams Dinner', text: 'Saturday, March 20, 2027, at the North Little Rock Event Center.', href: '/dinner/', cta: 'See the details', until: '2027-03-20' },
];

export const today = (now = new Date()) => now.toLocaleDateString('en-CA', { timeZone: 'America/Chicago' });
export const current = () => announcements.filter((a) => a.until >= today());
