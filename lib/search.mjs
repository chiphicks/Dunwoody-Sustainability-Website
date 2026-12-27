// Finds the listings and pages that match what someone typed in the search bar.

/**
 * Reduces a word to its root, so "recycle" also finds "recycling" and "trees" finds "tree".
 * @param {string} word
 */
function root(word) {
  const short = word.replace(/(ing|s)$/, "");
  const base = short.length >= 3 ? short : word;
  return base.length > 4 ? base.replace(/e$/, "") : base;
}

/** @param {string} text */
function words(text) {
  return text.toLowerCase().replace(/['’]/g, "").match(/[\p{L}\p{N}]+/gu) ?? [];
}

/**
 * Entries that contain every word typed, best match first. A typed word also
 * matches the start of a longer word, unless it is as short as "EV". Title matches come before other matches.
 * @template {{title: string, text: string}} T
 * @param {T[]} entries
 * @param {string} query
 * @returns {T[]}
 */
export function search(entries, query) {
  const terms = words(query).map(root);
  if (terms.length === 0) return [];
  const has = (/** @type {string} */ text) => {
    const found = words(text);
    return (/** @type {string} */ term) => found.some((word) => (term.length < 3 ? word === term : word.startsWith(term)));
  };
  return entries
    .filter((entry) => terms.every(has(`${entry.title} ${entry.text}`)))
    .map((entry) => ({ entry, inTitle: terms.filter(has(entry.title)).length }))
    .sort((a, b) => b.inTitle - a.inTitle)
    .map(({ entry }) => entry);
}
