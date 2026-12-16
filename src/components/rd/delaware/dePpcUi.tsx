import type { CSSProperties, ReactNode } from "react";
import {
  FiBarChart2,
  FiCalendar,
  FiCheck,
  FiCheckCircle,
  FiCrosshair,
  FiFileText,
  FiFilter,
  FiHeadphones,
  FiLink2,
  FiMapPin,
  FiPhone,
  FiPieChart,
  FiSearch,
  FiSettings,
  FiSlash,
  FiSun,
  FiTrendingUp,
} from "react-icons/fi";
import { cx } from "@/components/rd/dfw-kit/primitives";
import { Chip, UI_CARD, UiHead } from "@/components/rd/dfw-kit/ui";
import { PhoneFrame } from "@/components/rd/dfw-kit/visuals";
import type { DelawareData, FlCityUi } from "./types";
import { CARD, Flip, Slot, inAt, run } from "./uiBits";

/* UI for the Delaware PPC page only (16 Dec 2026); none of it appears on
   another page. Feature panels (three-county targeting with the border
   counties switched in or out, a filter for search terms that name the
   other Newarks, Dovers and Wilmingtons, the budget split by season with
   the Sussex beach lift), the four process steps (settings check, message
   match, call review, month in review), the "ac repair dover de" phone,
   the leads-by-county board on the dark card and the out-of-ten
   scorecard. Palette: the state flag's colonial blue and buff, with sage
   and deep teal (the page's pillars). Illustrations: "Your Company",
   relative bars and statuses only; no prices or client figures. */

const BLUE = "#1e4d8c";
const BUFF = "#c9a55c";
const BUFF_SOFT = "#f3e6c4";
const SAGE = "#2f7d5b";
const SAGE_SOFT = "#e3f1ea";
const DEEP = "#0f3d3e";
const GREY = "#cbd5e1";

/* ------------------------------------------------------ feature panels */

/* Simplified outline of Delaware, the same shape as the about-section card
   in DelawareUi.tsx (north arc, bay shore, Cape Henlopen, Atlantic coast,
   straight Maryland borders). viewBox 10 0 108 220. */
const OUTLINE =
  "M22 14 Q40 -2 58 16 L62 34 L60 52 L66 70 L72 92 L80 112 L90 132 L100 146 L106 150 L100 156 L104 172 L108 196 L110 214 L22 214 Z";

const COUNTIES = [
  {
    name: "New Castle County",
    short: "New Castle",
    towns: "Wilmington · Newark · Middletown",
    color: BLUE,
    y: 0,
    h: 78,
  },
  {
    name: "Kent County",
    short: "Kent",
    towns: "Dover · Smyrna · Milford",
    color: SAGE,
    y: 78,
    h: 60,
  },
  {
    name: "Sussex County",
    short: "Sussex",
    towns: "Lewes · Rehoboth Beach · Seaford",
    color: BUFF,
    y: 138,
    h: 90,
  },
];

/** Counties across the state line; `flip` switches on mid-loop. */
const BORDER: { place: string; flip?: boolean }[] = [
  { place: "Delaware County, PA" },
  { place: "Cecil County, MD", flip: true },
  { place: "Salem County, NJ" },
];

function Toggle({ on }: { on: boolean }) {
  return (
    <span className="tw:flex tw:items-center tw:gap-1.5 tw:text-[10.5px] tw:font-semibold">
      <span className={on ? "tw:text-[#1f7a3a]" : "tw:text-(--muted)"}>
        {on ? "Included" : "Excluded"}
      </span>
      <span
        className="tw:relative tw:block tw:h-4 tw:w-7 tw:flex-none tw:rounded-full"
        style={{ background: on ? SAGE : GREY }}
      >
        <i
          className={cx(
            "tw:absolute tw:top-0.5 tw:block tw:size-3 tw:rounded-full tw:bg-white",
            on ? "tw:left-3.5" : "tw:left-0.5",
          )}
        />
      </span>
    </span>
  );
}

/** Three county campaigns filling in on the state map, and the border
    counties across the PA, MD and NJ lines switched in or out. */
export function DePpcFeature1() {
  return (
    <div className={CARD}>
      <UiHead
        icon={<FiCrosshair />}
        title="County targeting"
        right={<Chip tone="blue">3 campaigns</Chip>}
      />
      <div className="tw:mt-4 tw:grid tw:grid-cols-[88px_minmax(0,1fr)] tw:items-center tw:gap-6 tw:max-bssm:grid-cols-[72px_minmax(0,1fr)] tw:max-bssm:gap-5">
        <div className="tw:relative tw:aspect-[108/220]">
          <svg
            viewBox="10 0 108 220"
            className="tw:absolute tw:inset-0 tw:size-full tw:overflow-visible"
          >
            <defs>
              <clipPath id="de-ppc-state">
                <path d={OUTLINE} />
              </clipPath>
            </defs>
            <path d={OUTLINE} fill="#eef2f7" />
            <g clipPath="url(#de-ppc-state)">
              {COUNTIES.map((c, i) => (
                <rect
                  key={c.name}
                  x="0"
                  y={c.y}
                  width="130"
                  height={c.h}
                  fill={c.color}
                  style={inAt(i + 1)}
                />
              ))}
              <path
                d="M0 78 H130 M0 138 H130"
                stroke="#fff"
                strokeWidth="2.5"
              />
            </g>
            <path
              d={OUTLINE}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </svg>
          {(
            [
              ["PA", "tw:-top-4 tw:left-[22%]"],
              ["NJ", "tw:top-[14%] tw:right-0"],
              ["MD", "tw:top-[46%] tw:-left-4"],
            ] as [string, string][]
          ).map(([s, pos]) => (
            <span
              key={s}
              className={cx(
                "tw:absolute tw:text-[9px] tw:font-semibold tw:tracking-[0.08em] tw:text-[#94a3b8]",
                pos,
              )}
            >
              {s}
            </span>
          ))}
        </div>
        <ul className="tw:grid tw:gap-2.5">
          {COUNTIES.map((c, i) => (
            <li
              key={c.name}
              className="tw:grid tw:grid-cols-[10px_minmax(0,1fr)] tw:gap-2"
              style={inAt(i + 1)}
            >
              <i
                className="tw:mt-1 tw:block tw:size-2.5 tw:rounded-[3px]"
                style={{ background: c.color }}
              />
              <span className="tw:min-w-0">
                <b className="tw:block tw:text-[12px]">{c.name}</b>
                <span className="tw:block tw:text-[10.5px]/[1.35] tw:text-(--muted)">
                  {c.towns}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="tw:mt-4 tw:text-[10.5px] tw:font-semibold tw:tracking-[0.08em] tw:text-(--muted) tw:uppercase">
        Across the state line
      </p>
      <ul className="tw:mt-2 tw:grid tw:gap-1.5">
        {BORDER.map((b, i) => (
          <li
            key={b.place}
            className="tw:flex tw:items-center tw:justify-between tw:gap-2 tw:rounded-[12px] tw:bg-(--panel) tw:px-3 tw:py-1.5 tw:text-[12px] tw:font-medium"
            style={inAt(i + 4)}
          >
            <span className="tw:truncate">{b.place}</span>
            {b.flip ? (
              <Flip n={3} from={<Toggle on={false} />} to={<Toggle on />} />
            ) : (
              <Toggle on={false} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

const SAME_NAME: { term: string; place: string; keep: boolean }[] = [
  { term: "emergency plumber newark nj", place: "Newark, NJ", keep: false },
  { term: "plumber newark de", place: "Newark, DE", keep: true },
  { term: "roof repair dover nh", place: "Dover, NH", keep: false },
  { term: "roof repair dover de", place: "Dover, DE", keep: true },
  { term: "ac repair wilmington nc", place: "Wilmington, NC", keep: false },
];

/** Search terms that name another state's Newark, Dover or Wilmington
    struck out and sent to a negative list; the Delaware ones kept. */
export function DePpcFeature2() {
  return (
    <div className={CARD}>
      <UiHead
        icon={<FiFilter />}
        tone="gold"
        title="Same-name town filter"
        right={
          <Flip
            n={2}
            from={<Chip tone="muted">Sorting…</Chip>}
            to={<Chip tone="red">3 excluded</Chip>}
          />
        }
      />
      <ul className="tw:mt-4 tw:grid tw:gap-1.5">
        {SAME_NAME.map((t, i) => (
          <li
            key={t.term}
            className="tw:grid tw:grid-cols-[minmax(0,1fr)_auto] tw:items-center tw:gap-2.5 tw:rounded-[12px] tw:border tw:border-(--line) tw:px-2.5 tw:py-1.5"
            style={inAt(i + 1)}
          >
            <span className="tw:min-w-0">
              <span
                className={cx(
                  "tw:block tw:truncate tw:font-mono tw:text-[10.5px]",
                  !t.keep && "tw:text-(--muted) tw:line-through",
                )}
              >
                {t.term}
              </span>
              <span className="tw:mt-0.5 tw:flex tw:items-center tw:gap-1 tw:text-[10px] tw:text-(--muted)">
                <FiMapPin className="tw:size-2.5 tw:flex-none" /> {t.place}
              </span>
            </span>
            {t.keep ? (
              <Chip tone="green">
                <FiCheckCircle /> Kept
              </Chip>
            ) : (
              <Chip tone="red">
                <FiSlash /> Excluded
              </Chip>
            )}
          </li>
        ))}
      </ul>
      <div
        className="tw:mt-3 tw:flex tw:flex-wrap tw:items-center tw:gap-1.5 tw:rounded-[12px] tw:px-3 tw:py-2 tw:text-[11px]"
        style={{ background: BUFF_SOFT, ...run("de-late") }}
      >
        <b className="tw:mr-1 tw:font-semibold">Negative list</b>
        {["nj", "nh", "nc", "delaware county pa"].map((n) => (
          <span
            key={n}
            className="tw:rounded-full tw:bg-white tw:px-2 tw:py-0.5 tw:font-mono tw:text-[10px]"
          >
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

/* Share of the ad budget by county in each season (relative, each column
   sums to 100): New Castle, Kent, Sussex. */
const SEASONS: { s: string; m: string; split: [number, number, number] }[] = [
  { s: "Winter", m: "Dec–Feb", split: [56, 26, 18] },
  { s: "Spring", m: "Mar–May", split: [46, 26, 28] },
  { s: "Summer", m: "Jun–Aug", split: [30, 20, 50] },
  { s: "Fall", m: "Sep–Nov", split: [48, 26, 26] },
];

/** The budget split by county through the year: Sussex's share swells for
    beach season while New Castle and Kent hold steady. */
export function DePpcFeature3() {
  return (
    <div className={CARD}>
      <UiHead
        icon={<FiSun />}
        tone="green"
        title="Budget split by season"
        right={<Chip tone="amber">Beach season</Chip>}
      />
      <div className="tw:mt-4 tw:grid tw:grid-cols-4 tw:gap-3 tw:max-bssm:gap-2">
        {SEASONS.map((q, i) => (
          <div key={q.s} className="tw:text-center" style={inAt(i + 1)}>
            <div
              className="tw:flex tw:h-[132px] tw:flex-col-reverse tw:gap-[2px] tw:overflow-hidden tw:rounded-[10px]"
              style={
                q.s === "Summer"
                  ? { outline: `2px solid ${BUFF}`, outlineOffset: 2 }
                  : undefined
              }
            >
              {q.split.map((v, k) => (
                <i
                  key={COUNTIES[k].short}
                  className="tw:block tw:w-full tw:flex-none"
                  style={{ height: `${v}%`, background: COUNTIES[k].color }}
                />
              ))}
            </div>
            <b className="tw:mt-2.5 tw:block tw:text-[12px]">{q.s}</b>
            <span className="tw:block tw:text-[10px] tw:text-(--muted)">
              {q.m}
            </span>
          </div>
        ))}
      </div>
      <ul className="tw:mt-3 tw:flex tw:flex-wrap tw:justify-center tw:gap-x-3 tw:gap-y-1 tw:text-[10.5px] tw:text-(--ink-2)">
        {COUNTIES.map((c) => (
          <li key={c.short} className="tw:flex tw:items-center tw:gap-1.5">
            <i
              className="tw:block tw:size-2 tw:rounded-[2px]"
              style={{ background: c.color }}
            />
            {c.short}
          </li>
        ))}
      </ul>
      <div
        className="tw:mt-3 tw:flex tw:items-center tw:gap-2 tw:rounded-[12px] tw:px-3 tw:py-2 tw:text-[11.5px] tw:font-medium"
        style={{ background: SAGE_SOFT, ...run("de-late") }}
      >
        <FiCalendar className="tw:flex-none" style={{ color: SAGE }} />
        Beach-home owners reached before they arrive
      </div>
    </div>
  );
}

/* ------------------------------------------------------- process steps */

const SETTINGS: { t: string; was: string; now: string }[] = [
  { t: "Location option", was: "Interest", now: "Presence" },
  { t: "Conversion goal", was: "Page views", now: "Calls, forms" },
  { t: "Auto-applied changes", was: "On", now: "Reviewed" },
  { t: "Call reporting", was: "Off", now: "On" },
];

const MATCH: { k: string; v: string; icon: ReactNode }[] = [
  { k: "Keyword", v: "ac repair dover", icon: <FiSearch /> },
  { k: "Headline", v: "AC Repair in Dover, DE", icon: <FiFileText /> },
  { k: "Page", v: "/ac-repair-dover-de", icon: <FiLink2 /> },
];

/* Call bars: relative loudness, drawn as a small waveform. */
const CALLS: { what: string; len: string; wave: number[]; tag: ReactNode }[] =
  [
    {
      what: "AC not cooling · Camden",
      len: "4:12",
      wave: [40, 70, 55, 90, 65, 80, 45, 75, 60, 85, 50, 70],
      tag: <Chip tone="green">Booked</Chip>,
    },
    {
      what: "Hang-up",
      len: "0:09",
      wave: [30, 45, 20],
      tag: <Chip tone="muted">Not counted</Chip>,
    },
    {
      what: "Water heater quote · Newark",
      len: "2:31",
      wave: [50, 65, 40, 75, 55, 60, 45, 70],
      tag: <Chip tone="amber">Callback</Chip>,
    },
  ];

const MONTH: { t: string; bars: number[] }[] = [
  { t: "Calls", bars: [44, 52, 60, 74] },
  { t: "Forms", bars: [30, 38, 42, 56] },
  { t: "Booked", bars: [28, 36, 46, 62] },
];

/** Delaware PPC process UIs. */
export function dePpcStepUis(process: DelawareData["process"]): ReactNode[] {
  const [, s2, s3, s4] = process.steps;
  return [
    <Slot key="de-ppc-settings">
      <UiHead
        icon={<FiSettings />}
        title="Account settings check"
        right={
          <Flip
            n={3}
            from={<Chip tone="amber">Checking…</Chip>}
            to={<Chip tone="green">4 fixed</Chip>}
          />
        }
      />
      <ul className="tw:grid tw:gap-1.5">
        {SETTINGS.map((s, i) => (
          <li
            key={s.t}
            className="tw:flex tw:items-center tw:justify-between tw:gap-2 tw:rounded-[10px] tw:border tw:border-(--line) tw:px-2.5 tw:py-1.5 tw:text-[11.5px] tw:font-medium"
            style={inAt(i + 1)}
          >
            <span className="tw:truncate">{s.t}</span>
            <Flip
              n={((i % 3) + 1) as 1 | 2 | 3}
              from={<Chip tone="red">{s.was}</Chip>}
              to={<Chip tone="green">{s.now}</Chip>}
            />
          </li>
        ))}
      </ul>
    </Slot>,

    <Slot key="de-ppc-match">
      <UiHead
        icon={<FiLink2 />}
        tone="gold"
        title="Message match"
        right={<Chip tone="blue">{s2?.tag}</Chip>}
      />
      <span className="tw:text-[10px] tw:font-semibold tw:tracking-[0.08em] tw:text-(--muted) tw:uppercase">
        Ad group · AC repair, Kent County
      </span>
      <ol className="tw:grid tw:gap-1.5">
        {MATCH.map((m, i) => (
          <li
            key={m.k}
            className="tw:grid tw:grid-cols-[16px_58px_minmax(0,1fr)_14px] tw:items-center tw:gap-2 tw:rounded-[10px] tw:bg-(--panel) tw:px-2.5 tw:py-1.5"
            style={inAt(i + 1)}
          >
            <span className="tw:text-[12px] tw:text-(--muted)">{m.icon}</span>
            <span className="tw:text-[10.5px] tw:text-(--muted)">{m.k}</span>
            <span className="tw:truncate tw:text-[11.5px] tw:font-medium">
              {m.v}
            </span>
            <FiCheck className="tw:size-3.5" style={{ color: SAGE }} />
          </li>
        ))}
      </ol>
    </Slot>,

    <Slot key="de-ppc-calls">
      <UiHead
        icon={<FiHeadphones />}
        tone="green"
        title="Call review"
        right={<Chip tone="blue">{s3?.tag}</Chip>}
      />
      <ul className="tw:grid tw:gap-1.5">
        {CALLS.map((c, i) => (
          <li
            key={c.what}
            className="tw:grid tw:grid-cols-[minmax(0,1fr)_auto] tw:items-center tw:gap-2 tw:rounded-[10px] tw:border tw:border-(--line) tw:px-2.5 tw:py-1.5"
            style={inAt(i + 1)}
          >
            <span className="tw:min-w-0">
              <b className="tw:block tw:truncate tw:text-[11px]">{c.what}</b>
              <span className="tw:mt-1 tw:flex tw:items-center tw:gap-2">
                <span className="tw:flex tw:h-3 tw:items-center tw:gap-[2px]">
                  {c.wave.map((h, k) => (
                    <i
                      key={k}
                      className="tw:block tw:w-[3px] tw:rounded-full"
                      style={{ height: `${h}%`, background: BLUE }}
                    />
                  ))}
                </span>
                <span className="tw:text-[10px] tw:text-(--muted)">
                  {c.len}
                </span>
              </span>
            </span>
            {c.tag}
          </li>
        ))}
      </ul>
    </Slot>,

    <Slot key="de-ppc-month">
      <UiHead
        icon={<FiBarChart2 />}
        title="Month in review"
        right={<Chip tone="green">{s4?.tag}</Chip>}
      />
      <ul className="tw:grid tw:grid-cols-3 tw:gap-2">
        {MONTH.map((m, i) => (
          <li
            key={m.t}
            className="tw:rounded-[12px] tw:bg-(--panel) tw:px-2.5 tw:pt-2 tw:pb-2.5"
            style={inAt(i + 1)}
          >
            <span className="tw:flex tw:items-center tw:justify-between tw:text-[11px] tw:font-semibold">
              {m.t}
              <FiTrendingUp style={{ color: SAGE }} />
            </span>
            <span className="tw:mt-2 tw:flex tw:h-9 tw:items-end tw:gap-1">
              {m.bars.map((v, k) => (
                <i
                  key={k}
                  className="tw:block tw:flex-1 tw:rounded-t-[3px]"
                  style={
                    {
                      "--h": `${v}%`,
                      height: `${v}%`,
                      background: k === m.bars.length - 1 ? BLUE : GREY,
                      ...run("de-rise"),
                    } as CSSProperties
                  }
                />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <p
        className="tw:flex tw:items-center tw:gap-2 tw:rounded-[10px] tw:px-2.5 tw:py-1.5 tw:text-[11px] tw:font-medium"
        style={{ background: BUFF_SOFT, ...run("de-late") }}
      >
        <FiCalendar className="tw:flex-none" style={{ color: BLUE }} />
        Next: Sussex budget up before Memorial Day
      </p>
    </Slot>,
  ];
}

/* ---------------------------------------------------------- journey */

/** "ac repair dover de" on a phone: a search ad with its location line,
    sitelinks and call button, then the lead it brings, from search to a
    booked visit. Decorative (the frame is aria-hidden). */
export function DePpcPhone() {
  return (
    <PhoneFrame>
      <div className="tw:absolute tw:inset-0 tw:bg-white tw:px-3 tw:pt-[40px] tw:text-(--ink)">
        <div className="tw:flex tw:items-center tw:gap-2 tw:rounded-full tw:bg-(--panel) tw:px-3 tw:py-2 tw:text-[11.5px]">
          <FiSearch className="tw:size-3.5 tw:flex-none tw:text-(--muted)" />
          <span className="tw:truncate">ac repair dover de</span>
        </div>
        <div
          className="tw:mt-3 tw:rounded-[14px] tw:border tw:border-(--line) tw:p-3"
          style={inAt(1)}
        >
          <span className="tw:flex tw:items-center tw:gap-2">
            <i
              className="tw:grid tw:size-6 tw:flex-none tw:place-items-center tw:rounded-full tw:text-[10px] tw:font-semibold tw:not-italic tw:text-white"
              style={{ background: BLUE }}
            >
              Y
            </i>
            <span className="tw:min-w-0 tw:text-[10px]/[1.3]">
              <b className="tw:block">Sponsored</b>
              <span className="tw:block tw:truncate tw:text-(--muted)">
                yourcompany.com
              </span>
            </span>
          </span>
          <b className="tw:mt-2 tw:block tw:text-[13.5px]/[1.3] tw:text-[#1a0dab]">
            AC Repair in Dover, DE | Book a Visit This Week
          </b>
          <span className="tw:mt-1 tw:block tw:text-[10.5px]/[1.4] tw:text-(--ink-2)">
            Licensed heating and cooling techs for Kent County homes.
          </span>
          <span className="tw:mt-2 tw:flex tw:items-center tw:gap-1 tw:text-[10.5px] tw:text-(--ink-2)">
            <FiMapPin
              className="tw:size-3 tw:flex-none"
              style={{ color: SAGE }}
            />
            Serves Dover, Camden and Smyrna
          </span>
          <span className="tw:mt-2 tw:grid tw:grid-cols-2 tw:gap-1 tw:text-[10.5px] tw:text-[#1a0dab]">
            {["AC repair", "Heat pumps", "Tune-up plans", "Reviews"].map(
              (s) => (
                <span
                  key={s}
                  className="tw:truncate tw:rounded-[8px] tw:bg-(--panel) tw:px-2 tw:py-1"
                >
                  {s}
                </span>
              ),
            )}
          </span>
          <span className="tw:mt-2.5 tw:grid tw:grid-cols-2 tw:gap-1.5 tw:text-[11px] tw:font-semibold">
            <span
              className="tw:flex tw:items-center tw:justify-center tw:gap-1 tw:rounded-full tw:py-1.5 tw:text-white"
              style={{ background: BLUE }}
            >
              <FiPhone className="tw:size-3" /> Call
            </span>
            <span className="tw:flex tw:items-center tw:justify-center tw:rounded-full tw:border tw:border-(--line) tw:py-1.5">
              Get a quote
            </span>
          </span>
        </div>
        <div className="tw:mt-2 tw:grid tw:gap-1.5 tw:opacity-60">
          {[0, 1].map((n) => (
            <div
              key={n}
              className="tw:rounded-[12px] tw:border tw:border-(--line) tw:p-2.5"
            >
              <i className="tw:block tw:h-1.5 tw:w-2/3 tw:rounded-full tw:bg-[#dfe5ee]" />
              <i className="tw:mt-1.5 tw:block tw:h-1.5 tw:w-1/2 tw:rounded-full tw:bg-[#e8edf3]" />
            </div>
          ))}
        </div>
        <div
          className="tw:absolute tw:inset-x-2 tw:bottom-3 tw:rounded-[20px] tw:px-4 tw:pt-3 tw:pb-3.5 tw:text-white tw:[box-shadow:var(--lift)]"
          style={{ background: DEEP, ...run("de-late") }}
        >
          <span className="tw:text-[10px] tw:text-white/70">
            New lead · Google Ads
          </span>
          <ol className="tw:mt-1.5 tw:flex tw:items-center tw:gap-2.5 tw:text-[10px] tw:font-medium">
            {["Searched", "Called", "Booked"].map((s, i) => (
              <li key={s} className="tw:flex tw:items-center tw:gap-1">
                <FiCheckCircle
                  className="tw:size-3"
                  style={{ color: i === 2 ? "#86efac" : "#cbd5e1" }}
                />
                {s}
              </li>
            ))}
          </ol>
          <b className="tw:mt-2 tw:block tw:text-[12.5px]">
            AC tune-up · Camden, DE
          </b>
          <span className="tw:text-[10.5px] tw:text-white/75">
            Thursday, 9:00 AM
          </span>
        </div>
      </div>
    </PhoneFrame>
  );
}

/* --------------------------------------------------------- dark card */

/* Lead mix per county: calls, forms, texts (relative). */
const BOARD: { county: string; towns: string; mix: [number, number, number]; color: string }[] = [
  { county: "New Castle", towns: "Wilmington · Newark", mix: [58, 26, 16], color: BLUE },
  { county: "Kent", towns: "Dover · Smyrna", mix: [64, 22, 14], color: SAGE },
  { county: "Sussex", towns: "Lewes · Rehoboth Beach", mix: [50, 30, 20], color: BUFF },
];
const MIX = [
  { label: "Calls", o: 1 },
  { label: "Forms", o: 0.6 },
  { label: "Texts", o: 0.35 },
];

/** Leads by county: each county's mix of calls, forms and texts, clicks
    from outside the service area blocked, and the console's three
    numbers. Decorative. */
export function DePpcDarkUi({
  console: c,
}: {
  console: DelawareData["band"]["console"];
}) {
  return (
    <div
      className={cx(
        UI_CARD,
        "tw:w-full tw:max-w-[480px] tw:p-5 tw:text-left tw:text-(--ink) tw:max-bssm:p-4",
      )}
      aria-hidden="true"
    >
      <div className="tw:flex tw:items-center tw:justify-between tw:gap-3">
        <b className="tw:flex tw:items-center tw:gap-2 tw:text-[15px]">
          <FiPieChart style={{ color: BLUE }} /> {c.title}
        </b>
        <Chip tone="blue">{c.tag}</Chip>
      </div>
      <ul className="tw:mt-4 tw:grid tw:gap-3">
        {BOARD.map((row, i) => (
          <li key={row.county} style={inAt(i + 1)}>
            <span className="tw:flex tw:items-baseline tw:justify-between tw:gap-2">
              <b className="tw:text-[12.5px]">{row.county}</b>
              <span className="tw:truncate tw:text-[10.5px] tw:text-(--muted)">
                {row.towns}
              </span>
            </span>
            <span className="tw:mt-1.5 tw:flex tw:h-2.5 tw:gap-[2px] tw:overflow-hidden tw:rounded-full">
              {row.mix.map((v, k) => (
                <i
                  key={MIX[k].label}
                  className="tw:block tw:h-full"
                  style={{
                    width: `${v}%`,
                    background: row.color,
                    opacity: MIX[k].o,
                  }}
                />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <ul className="tw:mt-3 tw:flex tw:gap-3 tw:text-[10.5px] tw:text-(--ink-2)">
        {MIX.map((m) => (
          <li key={m.label} className="tw:flex tw:items-center tw:gap-1.5">
            <i
              className="tw:block tw:size-2 tw:rounded-[2px] tw:bg-(--ink)"
              style={{ opacity: m.o }}
            />
            {m.label}
          </li>
        ))}
      </ul>
      <div
        className="tw:mt-3 tw:flex tw:items-center tw:gap-2.5 tw:rounded-[12px] tw:px-3 tw:py-2.5"
        style={{ background: BUFF_SOFT, ...run("de-late") }}
      >
        <span
          className="tw:grid tw:size-7 tw:flex-none tw:place-items-center tw:rounded-full tw:text-white"
          style={{ background: DEEP }}
        >
          <FiSlash className="tw:size-3.5" />
        </span>
        <span className="tw:text-[12px] tw:font-medium">
          Clicks from outside your area
        </span>
        <Chip tone="green" className="tw:ml-auto">
          Blocked
        </Chip>
      </div>
      <ul className="tw:mt-4 tw:grid tw:grid-cols-3 tw:gap-2">
        {c.metrics.map((m) => (
          <li
            key={m.label}
            className="tw:rounded-[12px] tw:bg-(--panel) tw:px-2.5 tw:py-2 tw:text-center"
          >
            <b
              className="tw:block tw:text-[19px] tw:leading-none tw:tracking-[-0.02em]"
              style={{ color: BLUE }}
            >
              {m.strong}
            </b>
            <span className="tw:mt-1 tw:block tw:text-[10.5px]/[1.25] tw:text-(--muted)">
              {m.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------------------------------- scorecard */

/** Out-of-ten cells: the first audit's cells in grey, the cells up to the
    goal filling in blue, and the score flipping from start to goal. */
export function DePpcScore({
  rows,
}: {
  rows: DelawareData["compare"]["scoreRows"];
}) {
  return (
    <div aria-hidden="true">
      <ul className="tw:grid tw:gap-4">
        {rows.map((row, ri) => {
          const from = Math.round(row.before / 10);
          const to = Math.round(row.after / 10);
          return (
            <li key={row.label}>
              <span className="tw:flex tw:items-center tw:justify-between tw:gap-2 tw:text-[13.5px] tw:font-medium">
                {row.label}
                <Flip
                  n={((ri % 3) + 1) as 1 | 2 | 3}
                  from={<Chip tone="muted">{from}/10</Chip>}
                  to={<Chip tone={to >= 9 ? "green" : "blue"}>{to}/10</Chip>}
                />
              </span>
              <span className="tw:mt-2 tw:grid tw:grid-cols-10 tw:gap-1">
                {Array.from({ length: 10 }, (_, i) => (
                  <span
                    key={i}
                    className="tw:relative tw:block tw:h-3 tw:rounded-[4px] tw:bg-(--panel)"
                  >
                    {i < to ? (
                      <i
                        className="tw:absolute tw:inset-0 tw:block tw:rounded-[4px]"
                        style={
                          i < from
                            ? { background: GREY }
                            : { background: BLUE, ...inAt(i - from + 1) }
                        }
                      />
                    ) : null}
                  </span>
                ))}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="tw:mt-5 tw:flex tw:flex-wrap tw:items-center tw:gap-x-4 tw:gap-y-1 tw:text-[12.5px] tw:text-(--muted)">
        <span className="tw:flex tw:items-center tw:gap-1.5">
          <i
            className="tw:block tw:size-3 tw:rounded-[3px]"
            style={{ background: GREY }}
          />
          First audit
        </span>
        <span className="tw:flex tw:items-center tw:gap-1.5">
          <i
            className="tw:block tw:size-3 tw:rounded-[3px]"
            style={{ background: BLUE }}
          />
          Goal after 90 days
        </span>
      </p>
    </div>
  );
}

/** The Delaware PPC page's UI set (registered in ./flCities.tsx). */
export const dePpcUi: FlCityUi = {
  Feature1: DePpcFeature1,
  Feature2: DePpcFeature2,
  Feature3: DePpcFeature3,
  Phone: DePpcPhone,
  DarkUi: DePpcDarkUi,
  Score: DePpcScore,
  stepUis: dePpcStepUis,
};
