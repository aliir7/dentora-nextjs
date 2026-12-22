import { normalizePersian } from '@/lib/format';

function distance(a: string, b: string) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++)
      next[j] = Math.min(
        next[j - 1] + 1,
        prev[j] + 1,
        prev[j - 1] + Number(a[i - 1] !== b[j - 1]),
      );
    prev = next;
  }
  return prev[b.length];
}
export function matchesSearch(text: string, query: string) {
  const hay = normalizePersian(text);
  const tokens = normalizePersian(query).split(' ').filter(Boolean);
  return tokens.every(
    (token) =>
      hay.includes(token) ||
      (token.length >= 4 &&
        hay
          .split(' ')
          .some(
            (word) =>
              Math.abs(word.length - token.length) <= 1 &&
              distance(word, token) <= 1,
          )),
  );
}
