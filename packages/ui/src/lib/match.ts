/** Folds case, Latin accents, Arabic short vowels and letter variants so search ignores them. */
export function normalizeText(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u0640]/g, "")
    .replace(/[\u0622\u0623\u0625\u0671]/g, "\u0627")
    .replace(/\u0649/g, "\u064a")
    .replace(/\u0629/g, "\u0647")
    .toLocaleLowerCase();
}

/** True when every word of the query appears in the text or its keywords. */
export function matchesQuery(query: string, text: string, keywords: string[] = []) {
  const words = normalizeText(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = normalizeText([text, ...keywords].join(" "));
  return words.every((word) => haystack.includes(word));
}
