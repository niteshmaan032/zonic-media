/* Christmas on the homepage hero (owner, 1 Dec 2026): snowfall, with the
   plus marks hidden. On from 1 Dec 2026 to the end of 1 Jan 2027. The
   homepage revalidates every 5 minutes, so the hero goes back to normal
   after New Year without a deploy. */

const FROM = new Date(2026, 11, 1);
const UNTIL = new Date(2027, 0, 2);

export const isChristmas = (now = new Date()) => now >= FROM && now < UNTIL;
