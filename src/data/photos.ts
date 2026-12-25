// Real photos of ICHE's community. Put the files in src/assets/community/ and list them here.
// Pages show a photo section only when photos are listed for them, so nothing looks empty meanwhile.
// Use ICHE's own photos, with permission from the people in them (and from a parent for any child).
export type Place = 'home' | 'services' | 'visit' | 'about' | 'history';
export interface Photo { file: string; alt: string; caption?: string; places: Place[] }

export const photos: Photo[] = [
  // { file: 'jumuah.jpg', alt: 'Men and women leaving Jumuah prayer', caption: 'After Jumuah, March 2026', places: ['home', 'visit'] },
];
