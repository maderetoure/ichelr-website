// All facts the website shows live here, so the website admin can update them in one place.
// Anything ICHE has not confirmed yet is set to null and stays hidden on the live site.
// Run `npm run build:preview` to see those spots marked "ICHE to confirm".

export const SHOW_DRAFTS = process.env.SHOW_DRAFTS === 'true';

export const org = {
  name: 'Islamic Center for Human Excellence',
  short: 'ICHE',
  motto: 'Where Faith Meets Excellence',
  status: '501(c)(3) nonprofit',
  address: { street: '1717 Wright Avenue', city: 'Little Rock', state: 'AR', zip: '72202' },
  email: 'icheonline@gmail.com',
  phone: null as string | null, // ICHE to provide
  facebook: 'https://www.facebook.com/ICHExcellence/',
  imam: 'Imam Faruq Bilal Rasheed',
};

// Every Donate button goes to /donate/. The three Zeffy forms are shown on our own pages (ZeffyForm.astro):
// `form` is the address inside Zeffy's embed code, `page` is the backup link if the form does not show.
export const links = { donate: '/donate/' };
export const zeffy = {
  donate: { form: 'https://www.zeffy.com/embed/donation-form/donate-for-new-masjid', page: 'https://www.zeffy.com/en-US/donation-form/donate-for-new-masjid' },
  bricks: { form: 'https://www.zeffy.com/embed/ticketing/personalized-engraded-bricks', page: 'https://www.zeffy.com/en-US/ticketing/personalized-engraded-bricks' },
  dinner: { form: 'https://www.zeffy.com/embed/ticketing/the-100-muslim-menimams-new-masjid-fundraising-dinner', page: 'https://www.zeffy.com/en-US/ticketing/the-100-muslim-menimams-new-masjid-fundraising-dinner' },
};

// Update after each count from ICHE and Zeffy. `raised` is the figure shown; keep it honest ("200,000+" until exact).
export const fund = {
  goal: 600000,
  raised: 200000,
  raisedLabel: '$200,000+',
  headline: 'One third of the way up', // homepage headline: change it when `raised` changes. The drawing fills in by itself.
  remainingLabel: 'Under $400,000',
  updated: 'December 2026',
  useOfFunds: null as string | null, // ICHE statement
  constructionStatus: null as string | null,
  groundbreaking: null as string | null,
  opening: null as string | null,
};

export const fundPct = Math.min(100, Math.round((fund.raised / fund.goal) * 100));

export const dinner = {
  title: 'The 100 Muslim Men/Imams Dinner',
  fullTitle: 'The 100 Muslim Men/Imams New Masjid Fundraising Dinner',
  date: 'Saturday, March 20, 2027',
  dateShort: { month: 'Mar', day: '20' },
  isoStart: '2027-03-20T16:00:00-05:00',
  isoEnd: '2027-03-20T22:00:00-05:00',
  time: '4:00–10:00 PM CDT',
  venue: 'North Little Rock Event Center' as string | null,
  address: '120 N Main St, North Little Rock, AR 72114',
  parking: null as string | null,
  seatsPerTable: null as string | null,
  program: null as string | null,
  dressCode: null as string | null,
  installments: null as string | null,
};

export const bricks = {
  price: '$150',
  limits: null as string | null, // lines and characters per brick
  size: null as string | null,
  multiple: null as string | null,
  installDate: null as string | null,
};

// Athan times are calculated daily in prayer-times.ts; iqamah follows by this many minutes.
export const prayer = {
  iqamahAfter: { Fajr: 30, Dhuhr: 15, Asr: 15, Maghrib: 15, Isha: 15 } as Record<string, number>,
  jumuah: '1:15 PM',
  taaleem: '1:30 PM', // year-round
};

// The menu, in this order, on computers and phones: first the masjid, then the building project.
export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About Us' },
  { href: '/services/', label: 'Services' },
  { href: '/visit/', label: 'Prayer & Visit' },
  { href: '/new-masjid/', label: 'New Masjid' },
  { href: '/bricks/', label: 'Bricks' },
  { href: '/dinner/', label: 'Dinner' },
  { href: '/visit/#contact', label: 'Contact' },
];

// Homepage video (YouTube). `id` is the part after v= in the link.
// The cover picture is src/assets/community/video-cover.jpg; replace it too if the video changes.
export const video = { id: 'yZapRjUttjg', title: 'What your gift builds' };

// Homepage 3D opening (src/components/Hero3D.astro). Its headline is `fund.headline` above.
export const hero3d = {
  accent: 'One third', // the part of the headline shown in gold
  switcher: true, // false hides the A / B / C tabs and shows only route B
  splineUrl: 'https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode', // PLACEHOLDER: template demo scene
  modelUrl: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/DamagedHelmet/glTF-Binary/DamagedHelmet.glb', // PLACEHOLDER: template demo model (a helmet)
};
