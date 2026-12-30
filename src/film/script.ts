// The words of the cartoon. They are shortened from the approved history on the About page, and are also what the narrator says:
// if you change a caption or a length here, the recording (public/audio/our-story.mp3) has to be made again.
// d: length in seconds. m: how many seconds of movement (play.ts) are played in that time. say: [starts at, words].
export type Scene = { d: number; m: number; year: string; say: [number, string][] };
export const script: Scene[] = [
  { d: 6.5, m: 7, year: 'Our story', say: [[0, 'The story of the first Muslim community to establish a place of worship in Arkansas.']] },
  { d: 7, m: 12, year: 'Late 1960s', say: [[0, 'In the late 1960s, a small group visits a Nation of Islam temple in Chicago.']] },
  { d: 5.5, m: 12, year: 'Late 1960s', say: [[0, 'What they hear starts a community that still prays on Wright Avenue today.']] },
  { d: 10, m: 17, year: 'Late 1960s', say: [[0, 'They hear the teachings of the Honorable Elijah Muhammad: self-respect, discipline, economic self-reliance and moral uplift.']] },
  { d: 6, m: 14, year: 'Late 1960s', say: [[0, 'They come home, tell others what they have learned, and begin meeting to study.']] },
  { d: 15, m: 19, year: '1975', say: [[0, 'In 1975, Elijah Muhammad passes away. His son, later known as Imam W. Deen Mohammed, becomes the leader.'], [9.3, 'He guides his followers toward Al-Islam as practiced around the world.']] },
  { d: 7, m: 14, year: '1975', say: [[0, 'He welcomes people of all races, and builds closer ties with Muslims in other countries.']] },
  { d: 13, m: 18, year: '1979', say: [[0, 'By 1979, about twenty African-American Muslim families have established Masjid Ameen Zakariah in a converted movie theater at 1717 Wright Avenue.']] },
  { d: 9, m: 15, year: '1975 to 2008', say: [[0, "The Qur'an becomes the foundation. The five daily prayers, Jumuah and fasting in Ramadan become common practice."]] },
  { d: 7.2, m: 13, year: '1975 to 2008', say: [[0, 'The doors open to people of every background, and members are encouraged to build up their neighborhoods.']] },
  { d: 6.2, m: 10, year: '2018', say: [[0, 'In 2018, Imam Faruq Bilal Rasheed is selected as Resident Imam.']] },
  { d: 9.3, m: 13, year: 'Today', say: [[0, 'Today the Center holds Jumuah and Taaleem, supports marriages and families, and provides janazah services and counseling.']] },
  { d: 10.5, m: 18, year: 'Today', say: [[0, 'Now we are building a new masjid at 40th and Potter.'], [4.3, 'The foundation is built. Every gift and every brick helps raise the walls.']] },
  { d: 6.8, m: 10, year: 'The next generation', say: [[0, '“You are the best community evolved for the good of all people.”']] },
];
export const total = script.reduce((n, s) => n + s.d, 0);
