// Words on the gold brick (Bricks page): layout shared by the server-drawn brick and the live preview.
export const styles = [
  { label: 'Family name', before: 'The', after: 'Family', sample: 'Your name' },
  { label: 'In memory', before: 'In loving memory of', after: '', sample: 'Your loved one' },
  { label: 'In honor', before: 'In honor of', after: '', sample: 'Our parents' },
  { label: 'For children', before: 'For our children', after: '', sample: 'And theirs' },
];
const fit = (t: string, base: number) => Math.min(base, Math.floor(470 / Math.max(1, t.length * 0.86)));
export const layout = (before: string, name: string, after: string) => {
  const [a, b, c] = [before, name, after].map((t) => t.toUpperCase());
  return c
    ? [{ t: a, y: 74, s: fit(a, 27) }, { t: b, y: 142, s: fit(b, 58) }, { t: c, y: 194, s: fit(c, 27) }]
    : [{ t: a, y: 92, s: fit(a, 27) }, { t: b, y: 164, s: fit(b, 58) }, { t: '', y: 194, s: 27 }];
};
