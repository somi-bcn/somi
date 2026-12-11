/** Titles may mark a few words as `*accented*`. Split into plain and
 *  accented runs: odd indexes are the accented ones. */
export const splitAccents = (heading: string) => heading.split(/\*([^*]+)\*/);
