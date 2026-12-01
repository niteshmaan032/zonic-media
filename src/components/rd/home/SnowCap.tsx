import Image from "next/image";
import type { CSSProperties } from "react";

/* Snow piled on top of the four hero stat cards, with a festive figure
   sitting in each drift (owner, 1 Dec 2026: "give some snow over them",
   "they all look same, change the pattern", "make these santas sit on
   them", then a tree with gifts and a reindeer on the middle two cards,
   with the waving Santa moved to the last card).
   Each card gets its own drift: small even bumps, one big mound with an
   icicle, two humps, and a flat run rising to a pile on the right. The
   figures are the owner's images (public/images/christmas, cut from their
   PNGs); the drift sits in front so they look settled in the snow. The
   card must be position: relative. Shown while season.ts says it is
   Christmas. */

const DRIFTS = [
  // Small even bumps, three drips.
  "M4 33C1 24 9 14 26 10C40 4 56 8 70 6C90 2 108 9 126 6C148 1 168 8 186 5C206 1 226 8 244 5C262 2 280 8 288 14C297 19 298 28 294 34Q284 39 272 34Q262 31 252 35C249 42 241 43 239 36Q232 31 214 34Q196 37 182 32Q170 29 160 34C157 41 149 42 148 35Q140 30 122 33Q104 37 92 32Q80 29 70 34C67 42 58 43 57 35Q50 31 34 34Q18 37 4 33Z",
  // One big mound on the left, a long icicle and two drips.
  "M5 34C2 26 8 16 22 12C38 6 52 2 80 2C108 2 124 10 150 10C176 10 190 6 214 7C240 8 262 6 282 13C296 18 299 28 295 35Q286 40 276 35C272 33 266 34 264 38C262 45 254 46 253 38Q250 32 234 34Q214 37 196 33C190 32 186 34 185 38C184 44 176 44 176 37Q174 31 158 33Q138 36 124 34C123 42 121 45 119 45C117 45 116 42 115 34Q100 31 86 32Q64 36 44 33Q24 31 5 34Z",
  // Two humps, two drips.
  "M4 34C1 25 8 15 24 11C34 8 44 4 60 3C84 1 98 7 112 11C124 14 136 12 148 8C166 2 196 1 214 4C236 7 252 12 268 11C284 10 296 18 296 28C296 32 295 34 293 36Q280 39 268 34Q256 30 244 34Q226 39 208 34C202 32 197 33 196 38C195 44 187 44 187 37Q184 31 168 33Q150 36 136 32Q122 29 108 34Q92 39 78 34C72 32 68 33 67 38C66 45 57 45 57 37Q50 31 36 33Q20 36 4 34Z",
  // Flat on the left, rising to a pile on the right, four small drips.
  "M4 33C2 27 6 21 16 18C34 13 52 14 70 13C92 12 110 15 130 14C152 13 170 10 190 8C214 5 230 1 252 1C274 1 292 10 296 22C298 28 297 32 294 35Q284 39 276 35C273 34 270 35 269 39C268 44 262 44 262 38Q258 33 244 34Q228 36 214 33Q196 30 182 34C178 36 175 36 174 40C173 46 165 46 165 39Q162 33 148 33Q132 34 118 32C112 31 109 33 108 37C107 42 101 42 101 36Q98 31 84 33Q64 36 48 32C42 31 39 33 38 37C37 41 32 41 32 36Q28 32 18 33Q10 34 4 33Z",
];

// One figure per card (file size in px), placed clear of the hero buttons.
const SITTING = "tw:h-[clamp(90px,8.2vw,120px)]";
const TOPPERS: { file: string; w: number; h: number; size: string; spot: CSSProperties }[] = [
  { file: "santa-sitting-1", w: 238, h: 300, size: SITTING, spot: { right: "14%" } },
  // The tree stands taller; it sits on the shortest card, so it still
  // clears the buttons above.
  { file: "tree-gifts", w: 239, h: 360, size: "tw:h-[clamp(110px,11vw,160px)]", spot: { left: "12%" } },
  { file: "reindeer-sitting", w: 210, h: 300, size: SITTING, spot: { right: "6%" } },
  { file: "santa-sitting-2", w: 255, h: 300, size: SITTING, spot: { right: "10%" } },
];

export function SnowCap({ variant }: { variant: number }) {
  const d = DRIFTS[variant % DRIFTS.length];
  const top = TOPPERS[variant % TOPPERS.length];
  return (
    <>
      <Image
        src={`/images/christmas/${top.file}.webp`}
        alt=""
        width={top.w}
        height={top.h}
        sizes="130px"
        className={`tw:pointer-events-none tw:absolute tw:bottom-[calc(100%-6px)] tw:w-auto tw:drop-shadow-[0_6px_8px_rgba(12,21,38,0.18)] ${top.size}`}
        style={top.spot}
      />
      <svg
        viewBox="0 0 300 46"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className="tw:pointer-events-none tw:absolute tw:-top-[17px] tw:-left-2 tw:z-1 tw:h-[46px] tw:w-[calc(100%+16px)] tw:drop-shadow-[0_3px_4px_rgba(12,21,38,0.12)]"
      >
        <path d={d} fill="#d6e6f7" transform="translate(0 3)" />
        <path d={d} fill="#fff" />
      </svg>
    </>
  );
}
