// Length (seconds) and captions of each scene. The words come from the approved history on the About page: change them there and here together.
export type Scene = { d: number; year: string; say: [number, string][] };
export const script: Scene[] = [
  { d: 7, year: 'Our story', say: [[0, 'The story of the first Muslim community to establish a place of worship in Arkansas.']] },
  { d: 12, year: 'Late 1960s', say: [[0, 'In the late 1960s, a small group sets out to visit a Nation of Islam temple in Chicago.']] },
  { d: 12, year: 'Late 1960s', say: [[0, 'What they hear there will start a community that still prays on Wright Avenue today.']] },
  { d: 17, year: 'Late 1960s', say: [[0, 'At the temple, they hear the teachings of the Honorable Elijah Muhammad: self-respect, discipline, economic self-reliance and moral uplift.'], [9, 'For African Americans who had endured slavery, segregation and exclusion, the message carries special weight.']] },
  { d: 14, year: 'Late 1960s', say: [[0, 'The visitors come home and tell others what they have learned.'], [6.5, 'People begin meeting to study, following the teachings of the Nation of Islam.']] },
  { d: 19, year: '1975', say: [[0, 'Elijah Muhammad passes away in February 1975. His son, later known as Imam W. Deen Mohammed, becomes the leader.'], [9.5, "He has studied the Qur'an extensively, and he begins guiding his followers toward Al-Islam as practiced around the world."]] },
  { d: 14, year: '1975', say: [[0, 'He teaches the Five Pillars of Al-Islam and welcomes people of all races as fellow worshippers.'], [7.5, 'He builds closer ties with Muslims in other countries.']] },
  { d: 18, year: '1979', say: [[0, 'In Little Rock, a movie theater at 1717 Wright Avenue is converted into a masjid.'], [8.5, 'By 1979, about twenty African-American Muslim families have established Masjid Ameen Zakariah here.']] },
  { d: 15, year: '1975 to 2008', say: [[0, "The Qur'an becomes the foundation for belief, worship and daily life."], [7, 'The five daily prayers, Jumuah and fasting in Ramadan become common practice.']] },
  { d: 13, year: '1975 to 2008', say: [[0, 'The doors open to people of every background.'], [5.5, 'Members are encouraged to build up their neighborhoods as full citizens.']] },
  { d: 10, year: '2018', say: [[0, 'Imam Faruq Bilal Rasheed is selected as Resident Imam.']] },
  { d: 13, year: 'Today', say: [[0, 'ICHE holds Jumuah and Taaleem, supports marriages and families, and provides janazah services and counseling.']] },
  { d: 18, year: 'Today', say: [[0, 'Now we are building a new masjid at 40th and Potter.'], [8.5, 'The foundation is built. Every gift and every brick helps raise the walls.']] },
  { d: 10, year: 'The next generation', say: [[0, '“You are the best community evolved for the good of all people.”']] },
];
export const total = script.reduce((n, s) => n + s.d, 0);
