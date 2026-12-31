/* New Year on the homepage hero (owner, 31 Dec 2026): a floating button that
   opens full-screen fireworks with "Happy New Year 2027 from Zonic Media".
   It replaced the Christmas snow, sky and figures (1 Dec 2026, commit
   1e48c0d; removed 31 Dec 2026). On from 31 Dec 2026 to the end of 15 Jan
   2027. The homepage revalidates every 5 minutes, so the button goes away
   on its own after that without a deploy. */

const FROM = new Date(2026, 11, 31);
const UNTIL = new Date(2027, 0, 16);

export const isNewYear = (now = new Date()) => now >= FROM && now < UNTIL;
