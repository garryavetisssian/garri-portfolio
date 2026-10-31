/** Newest dated work first in every collection. Equal years retain the supplied
 * chronology; an unknown date never pretends to be newer than dated work. */
export function orderCollectionItems<T extends { slug: string; year: string }>(items: T[], _collection: string): T[] {
  const latestYear = (year: string) => {
    const years = year.match(/\b(?:19|20)\d{2}\b/g);
    return years ? Math.max(...years.map(Number)) : -Infinity;
  };
  return [...items].sort((a, b) => {
    const first = latestYear(a.year), second = latestYear(b.year);
    return first === second ? 0 : second - first;
  });
}
