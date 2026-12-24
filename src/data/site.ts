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
  email: 'cheonline@gmail.com',
  phone: null as string | null, // ICHE to provide
  facebook: 'https://www.facebook.com/ICHExcellence/',
  imam: 'Imam Faruq Bilal Rasheed',
  imamShort: 'Imam Faruq Rasheed',
};

export const links = {
  donate: 'https://www.zeffy.com/en-US/donation-form/donate-for-new-masjid',
  bricks: 'https://www.zeffy.com/en-US/ticketing/personalized-engraded-bricks',
  dinner: 'https://www.zeffy.com/en-US/ticketing/the-100-muslim-menimams-new-masjid-fundraising-dinner',
};

// Update after each count from ICHE and Zeffy. `raised` is the figure shown; keep it honest ("200,000+" until exact).
export const fund = {
  goal: 600000,
  raised: 200000,
  raisedLabel: '$200,000+',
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
  venue: null as string | null, // venue name, ICHE to confirm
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

// Iqamah times are samples until ICHE connects or shares the Athan app schedule.
export const prayer = {
  source: 'Athan app',
  dateLabel: 'Sunday, December 13, 2026',
  hijri: '4 Rajab 1448',
  sample: true,
  times: [
    { name: 'Fajr', begins: '5:53 AM', iqamah: '6:15 AM' },
    { name: 'Dhuhr', begins: '12:03 PM', iqamah: '12:30 PM' },
    { name: 'Asr', begins: '2:41 PM', iqamah: '3:00 PM' },
    { name: 'Maghrib', begins: '4:59 PM', iqamah: '5:04 PM' },
    { name: 'Isha', begins: '6:14 PM', iqamah: '7:00 PM' },
  ],
  jumuah: '1:15 PM',
  taaleem: '11:00 AM', // sample, ICHE to confirm
};

export const nav = [
  { href: '/new-masjid/', label: 'The New Masjid' },
  { href: '/services/', label: 'Services' },
  { href: '/visit/', label: 'Prayer & Visit' },
  { href: '/dinner/', label: 'Dinner' },
  { href: '/bricks/', label: 'Bricks' },
  { href: '/about/', label: 'About Us' },
];
