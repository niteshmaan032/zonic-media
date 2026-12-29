import type { CSSProperties, ReactNode } from "react";
import type { IconType } from "react-icons";
import { FaStar } from "react-icons/fa6";
import {
  FiArrowUpRight,
  FiBarChart2,
  FiCalendar,
  FiCheck,
  FiFileText,
  FiInbox,
  FiKey,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiSearch,
  FiShield,
  FiSliders,
  FiStar,
  FiTrendingUp,
  FiUser,
} from "react-icons/fi";
import { cx } from "@/components/rd/dfw-kit/primitives";
import { GoogleG } from "@/components/rd/dfw-kit/visuals";
import {
  BENTO,
  CHANGES,
  COMPARE,
  MOVE,
  RANKING,
  RHYTHM,
  WHAT,
  type ServiceCard,
} from "./content";

/* Local Service Ads page UI pieces (30 Nov 2026). Server-rendered; the
   loops are CSS only (lsa.css), so every word is in the HTML from the
   first byte and the shared AnimationGate pauses them off screen.
   Examples carry no figures, no prices and no real company names. */

export const SERVICE_ICONS: Record<ServiceCard["icon"], IconType> = {
  verified: FiShield,
  profile: FiMapPin,
  reviews: FiStar,
  budget: FiSliders,
  inbox: FiInbox,
  report: FiBarChart2,
};

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/* Google Verified seal: a 12-point rosette with a check. */
const SEAL = Array.from({ length: 24 }, (_, i) => {
  const r = i % 2 ? 9.4 : 11;
  const a = (Math.PI * i) / 12 - Math.PI / 2;
  return `${(12 + r * Math.cos(a)).toFixed(2)},${(12 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

export function VerifiedMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <polygon points={SEAL} fill="#1e8e3e" />
      <path
        d="M7.6 12.4l3 3 5.8-6"
        fill="none"
        stroke="#fff"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Stars({ className }: { className?: string }) {
  return (
    <span
      className={cx("tw:flex tw:gap-px tw:text-[#fbbc04]", className)}
      aria-hidden="true"
    >
      {[0, 1, 2, 3, 4].map((n) => (
        <FaStar key={n} className="tw:size-3" />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------ hero bento */

const TILE =
  "tw:relative tw:flex tw:flex-col tw:overflow-hidden tw:rounded-[28px] tw:p-5 tw:max-bssm:rounded-[20px] tw:max-bssm:p-3.5";

function TileTop({ icon, tone }: { icon: ReactNode; tone: string }) {
  return (
    <span
      className="tw:flex tw:items-start tw:justify-between"
      aria-hidden="true"
    >
      <span
        className={cx(
          "tw:grid tw:size-12 tw:place-items-center tw:rounded-[16px] tw:text-[21px] tw:max-bssm:size-9 tw:max-bssm:rounded-[12px] tw:max-bssm:text-[16px]",
          tone,
        )}
      >
        {icon}
      </span>
      <FiTrendingUp className="tw:size-5 tw:opacity-70 tw:max-bssm:size-4" />
    </span>
  );
}

function TileText({
  title,
  body,
  tone = "light",
}: {
  title: string;
  body: string;
  tone?: "light" | "dark";
}) {
  return (
    <span className="tw:block">
      <b
        className={cx(
          "tw:block tw:text-[clamp(17px,1.4vw,21px)] tw:leading-[1.2] tw:font-medium tw:tracking-[-0.01em] tw:max-bssm:text-[15.5px]",
          tone === "dark" ? "tw:text-white" : "tw:text-(--ink)",
        )}
      >
        {title}
      </b>
      <span
        className={cx(
          "tw:mt-1.5 tw:block tw:text-[15.5px]/[1.5] tw:max-bssm:text-[14px]/[1.45]",
          tone === "dark" ? "tw:text-white/85" : "tw:text-(--ink-2)",
        )}
      >
        {body}
      </span>
    </span>
  );
}

/** Hero bento: four outcomes around the LSA ad itself. */
export function HeroBento() {
  const b = BENTO;
  return (
    <ul
      className="lsa-bento tw:grid tw:grid-cols-2 tw:gap-4 tw:max-bssm:gap-2.5"
      aria-label="What Local Services Ads do for your business"
    >
      {/* Top of Google: the ad itself */}
      <li
        className={cx(
          TILE,
          "tw:row-span-2 tw:gap-5 tw:bg-(--blue) tw:text-white tw:max-bssm:gap-3.5",
        )}
      >
        <TileTop icon={<FiSearch />} tone="tw:bg-white/15 tw:text-white" />
        <div className="tw:mt-auto tw:grid tw:gap-2" aria-hidden="true">
          <div className="lsa-ad tw:rounded-[18px] tw:bg-white tw:p-3.5 tw:text-(--ink) tw:shadow-[0_20px_34px_-20px_rgba(12,21,38,0.55)] tw:max-bssm:rounded-[14px] tw:max-bssm:p-2.5">
            <p className="tw:text-[12px] tw:font-semibold tw:text-(--muted) tw:max-bssm:text-[11px]">
              Sponsored
            </p>
            <div className="tw:mt-2 tw:flex tw:items-center tw:gap-2.5 tw:max-bssm:gap-2">
              <span className="tw:grid tw:size-9 tw:flex-none tw:place-items-center tw:rounded-full tw:bg-(--blue-soft) tw:text-[15px] tw:font-semibold tw:text-(--blue) tw:max-bssm:size-7 tw:max-bssm:text-[12px]">
                Y
              </span>
              <span className="tw:min-w-0">
                <b className="tw:flex tw:items-center tw:gap-1 tw:text-[14.5px] tw:leading-tight tw:max-bssm:text-[12.5px]">
                  <span className="tw:truncate">{b.top.ad.name}</span>
                  <VerifiedMark className="tw:size-4 tw:flex-none tw:max-bssm:size-3.5" />
                </b>
                <Stars className="tw:mt-1" />
              </span>
            </div>
            <p className="tw:mt-2 tw:text-[12.5px]/[1.4] tw:text-(--text) tw:max-bssm:hidden">
              {b.top.ad.trade} · {b.top.ad.meta}
            </p>
            <div className="tw:mt-3 tw:grid tw:grid-cols-2 tw:gap-1.5 tw:max-bssm:mt-2">
              <span className="lsa-call tw:inline-flex tw:items-center tw:justify-center tw:gap-1 tw:rounded-full tw:bg-(--blue) tw:py-1.5 tw:text-[12.5px] tw:font-medium tw:text-white tw:max-bssm:text-[11px]">
                <FiPhone className="tw:size-3" /> Call
              </span>
              <span className="tw:inline-flex tw:items-center tw:justify-center tw:gap-1 tw:rounded-full tw:border tw:border-(--line) tw:py-1.5 tw:text-[12.5px] tw:font-medium tw:text-(--ink-2) tw:max-bssm:text-[11px]">
                <FiMessageSquare className="tw:size-3" /> Message
              </span>
            </div>
          </div>
          {/* The regular results sit below the ad. */}
          <div className="tw:grid tw:gap-1.5 tw:rounded-[14px] tw:bg-white/12 tw:p-3 tw:max-bssm:p-2">
            <i className="tw:block tw:h-2 tw:w-3/4 tw:rounded-full tw:bg-white/35" />
            <i className="tw:block tw:h-2 tw:w-1/2 tw:rounded-full tw:bg-white/25" />
          </div>
        </div>
        <TileText title={b.top.title} body={b.top.body} tone="dark" />
      </li>

      {/* Google Verified badge */}
      <li className={cx(TILE, "tw:gap-4 tw:bg-(--gold) tw:max-bssm:gap-3")}>
        <span
          className="tw:flex tw:items-start tw:justify-between"
          aria-hidden="true"
        >
          <span className="tw:relative tw:grid tw:size-14 tw:place-items-center tw:max-bssm:size-10">
            <span className="lsa-ring tw:absolute tw:inset-0 tw:rounded-full tw:bg-[#1e8e3e]/30" />
            <VerifiedMark className="tw:relative tw:size-14 tw:max-bssm:size-10" />
          </span>
          <FiTrendingUp className="tw:size-5 tw:opacity-70 tw:max-bssm:size-4" />
        </span>
        <span className="tw:mt-auto">
          <TileText title={b.badge.title} body={b.badge.body} />
        </span>
      </li>

      {/* Pay per lead */}
      <li className={cx(TILE, "tw:gap-4 tw:bg-white tw:max-bssm:gap-3")}>
        <ul className="tw:flex tw:flex-wrap tw:gap-1.5" aria-hidden="true">
          {b.lead.types.map((t, i) => (
            <li
              key={t}
              className="tw:inline-flex tw:items-center tw:gap-1.5 tw:rounded-full tw:bg-(--panel) tw:py-1 tw:pr-2.5 tw:pl-1 tw:text-[13px] tw:font-medium tw:text-(--ink-2) tw:max-bssm:text-[11.5px]"
            >
              <span
                className="lsa-tick tw:grid tw:size-5 tw:place-items-center tw:rounded-full tw:bg-(--green) tw:text-white tw:max-bssm:size-4"
                style={vars({ "--d": `${i * 0.6}s` })}
              >
                <FiCheck className="tw:size-3 tw:[stroke-width:3.5] tw:max-bssm:size-2.5" />
              </span>
              {t}
            </li>
          ))}
        </ul>
        <span className="tw:mt-auto">
          <TileText title={b.lead.title} body={b.lead.body} />
        </span>
      </li>

      {/* More booked jobs */}
      <li
        className={cx(
          TILE,
          "tw:col-span-2 tw:grid tw:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] tw:items-end tw:gap-5 tw:bg-(--ink) tw:text-white tw:max-bssm:gap-3",
        )}
      >
        <span className="tw:flex tw:h-full tw:flex-col tw:gap-4 tw:max-bssm:gap-3">
          <TileTop
            icon={<FiCalendar />}
            tone="tw:bg-white/10 tw:text-(--gold)"
          />
          <span className="tw:mt-auto">
            <TileText title={b.booked.title} body={b.booked.body} tone="dark" />
          </span>
        </span>
        <span
          className="tw:relative tw:flex tw:h-[132px] tw:items-end tw:gap-1.5 tw:rounded-[18px] tw:bg-white/6 tw:px-3 tw:pt-9 tw:pb-3 tw:max-bssm:h-[112px] tw:max-bssm:gap-1 tw:max-bssm:px-2"
          aria-hidden="true"
        >
          <span className="tw:absolute tw:top-2.5 tw:left-3 tw:inline-flex tw:items-center tw:gap-1 tw:rounded-full tw:bg-(--gold) tw:px-2 tw:py-0.5 tw:text-[11.5px] tw:font-semibold tw:text-(--ink) tw:max-bssm:left-2 tw:max-bssm:text-[10.5px]">
            <FiCheck className="tw:size-3 tw:[stroke-width:3.5]" /> Booked
          </span>
          {[32, 44, 40, 56, 64, 78, 94].map((h, i) => (
            <i
              key={i}
              className="lsa-bar tw:block tw:flex-1 tw:rounded-t-[6px] tw:bg-white/85 tw:last:bg-(--gold)"
              style={vars({ height: `${h}%`, "--d": `${i * 0.12}s` })}
            />
          ))}
        </span>
      </li>
    </ul>
  );
}

/* ------------------------------------------------------------ what is LSA */

/** A results page for an emergency search, with the LSA unit on top. */
export function SerpMock() {
  const s = WHAT.serp;
  return (
    <div className="lsa-serp tw:w-full tw:max-w-[440px] tw:rounded-[24px] tw:bg-white tw:p-5 tw:[box-shadow:var(--lift)] tw:max-bssm:rounded-[18px] tw:max-bssm:p-3.5">
      <div className="tw:flex tw:items-center tw:gap-2.5 tw:rounded-full tw:border tw:border-(--line) tw:px-3.5 tw:py-2.5">
        <GoogleG className="tw:size-5 tw:flex-none" />
        <span className="lsa-q tw:text-[15px] tw:text-(--ink)">{s.query}</span>
        <FiSearch className="tw:ml-auto tw:size-4 tw:flex-none tw:text-(--blue)" />
      </div>
      <p className="tw:mt-4 tw:text-[12.5px] tw:font-semibold tw:text-(--muted)">
        {s.label}
      </p>
      <ul className="tw:mt-2 tw:grid tw:gap-2">
        {s.providers.map((p, i) => (
          <li
            key={`${p.name}-${i}`}
            className={cx(
              "lsa-prov tw:flex tw:items-center tw:gap-3 tw:rounded-[16px] tw:p-3",
              p.you
                ? "lsa-you tw:bg-(--blue-soft) tw:ring-2 tw:ring-(--blue)"
                : "tw:bg-(--panel)",
            )}
            style={vars({ "--d": `${i * 0.35}s` })}
          >
            <span
              className={cx(
                "tw:grid tw:size-9 tw:flex-none tw:place-items-center tw:rounded-full tw:text-[14px] tw:font-semibold",
                p.you
                  ? "tw:bg-(--blue) tw:text-white"
                  : "tw:bg-white tw:text-(--muted)",
              )}
            >
              {p.you ? "Y" : <FiUser className="tw:size-4" />}
            </span>
            <span className="tw:min-w-0 tw:flex-1">
              <b className="tw:flex tw:items-center tw:gap-1 tw:text-[14.5px] tw:leading-tight tw:font-medium tw:text-(--ink)">
                <span className="tw:truncate">{p.name}</span>
                <VerifiedMark className="tw:size-4 tw:flex-none" />
              </b>
              <span className="tw:mt-1 tw:flex tw:items-center tw:gap-2 tw:text-[12.5px] tw:text-(--text)">
                <Stars />
                {p.meta}
              </span>
            </span>
            <span
              className={cx(
                "tw:grid tw:size-9 tw:flex-none tw:place-items-center tw:rounded-full",
                p.you
                  ? "lsa-call tw:bg-(--blue) tw:text-white"
                  : "tw:bg-white tw:text-(--muted)",
              )}
            >
              <FiPhone className="tw:size-4" />
            </span>
          </li>
        ))}
      </ul>
      {/* Dashed top rule only: `border-dashed` would style all four sides. */}
      <ul className="tw:mt-4 tw:grid tw:gap-2 tw:border-t tw:border-(--line) tw:pt-4 tw:[--tw-border-style:dashed]">
        {s.below.map((label) => (
          <li key={label} className="tw:flex tw:items-center tw:gap-3">
            <span className="tw:w-[92px] tw:flex-none tw:text-[12.5px] tw:text-(--muted)">
              {label}
            </span>
            <i className="tw:block tw:h-2 tw:flex-1 tw:rounded-full tw:bg-(--panel)" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------- 2026 timeline */

/** Four changes on a rail that fills up to "Now". Real text, decorative
    motion on the rail and dots only. */
export function ChangeRail() {
  return (
    <div className="lsa-rail tw:relative">
      <span
        className="tw:absolute tw:top-[19px] tw:right-0 tw:left-0 tw:h-[3px] tw:rounded-full tw:bg-(--line) tw:max-bslg:top-0 tw:max-bslg:bottom-0 tw:max-bslg:left-[19px] tw:max-bslg:h-auto tw:max-bslg:w-[3px]"
        aria-hidden="true"
      >
        <span className="lsa-rail-fill tw:absolute tw:inset-0 tw:rounded-full tw:bg-(--blue)" />
      </span>
      <ol className="tw:relative tw:grid tw:grid-cols-4 tw:gap-5 tw:max-bslg:grid-cols-1 tw:max-bslg:gap-4">
        {CHANGES.items.map((c, i) => (
          <li
            key={c.tag}
            className="tw:flex tw:flex-col tw:gap-5 tw:max-bslg:flex-row tw:max-bslg:gap-4"
          >
            <span
              className="lsa-node tw:relative tw:z-1 tw:grid tw:size-10 tw:flex-none tw:place-items-center tw:rounded-full tw:border-[3px] tw:border-white tw:bg-(--ink) tw:text-[14px] tw:font-semibold tw:text-white"
              style={vars({ "--d": `${i * 1.2}s` })}
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <div className="tw:flex-1 tw:rounded-[26px] tw:bg-white tw:p-6 tw:max-bssm:rounded-[22px] tw:max-bssm:p-5">
              <span className="tw:inline-flex tw:rounded-full tw:bg-(--blue-soft) tw:px-3 tw:py-1 tw:text-[14px] tw:font-semibold tw:text-(--blue)">
                {c.tag}
              </span>
              <h3 className="tw:mt-4 tw:text-[20px]/[1.3]">{c.title}</h3>
              <p className="tw:mt-2.5 tw:text-[16px]/[1.6] tw:text-(--text)">
                {c.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ------------------------------------------- three-column plain tables */

/** A three-column table that turns into stacked cards on phones, so nobody
    has to scroll sideways. `strong` tints the column that matters most. */
function StackTable({
  caption,
  columns,
  rows,
  strong,
}: {
  caption: string;
  columns: string[];
  rows: string[][];
  strong: 1 | 2;
}) {
  return (
    <div className="tw:overflow-hidden tw:rounded-[28px] tw:bg-(--panel) tw:p-2 tw:max-bsmd:rounded-none tw:max-bsmd:bg-transparent tw:max-bsmd:p-0">
      <table className="tw:w-full tw:table-fixed tw:border-separate tw:border-spacing-0 tw:text-left tw:max-bsmd:block">
        <caption className="tw:sr-only">{caption}</caption>
        <thead className="tw:max-bsmd:sr-only">
          <tr>
            {columns.map((c, i) => (
              <th
                key={c}
                scope="col"
                className={cx(
                  "tw:px-5 tw:py-4 tw:text-[17px] tw:font-medium",
                  i === 0 && "tw:w-[22%]",
                  i === strong
                    ? "tw:rounded-t-[20px] tw:bg-(--blue) tw:text-white"
                    : "tw:text-(--ink)",
                )}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="tw:max-bsmd:grid tw:max-bsmd:gap-3">
          {rows.map((row, r) => (
            <tr
              key={row[0]}
              className="tw:max-bsmd:block tw:max-bsmd:rounded-[22px] tw:max-bsmd:bg-(--panel) tw:max-bsmd:p-5"
            >
              <th
                scope="row"
                className="tw:border-t tw:border-(--line) tw:px-5 tw:py-5 tw:align-top tw:text-[17px]/[1.4] tw:font-medium tw:text-(--ink) tw:max-bsmd:block tw:max-bsmd:border-0 tw:max-bsmd:p-0 tw:max-bsmd:text-[19px]"
              >
                {row[0]}
              </th>
              {[1, 2].map((c) => (
                <td
                  key={c}
                  className={cx(
                    "tw:border-t tw:px-5 tw:py-5 tw:align-top tw:text-[16px]/[1.55] tw:max-bsmd:mt-3 tw:max-bsmd:block tw:max-bsmd:border-0 tw:max-bsmd:bg-transparent tw:max-bsmd:p-0",
                    c === strong
                      ? cx(
                          "tw:border-white/60 tw:bg-(--blue-soft) tw:text-(--ink)",
                          r === rows.length - 1 && "tw:rounded-b-[20px]",
                        )
                      : "tw:border-(--line) tw:text-(--text)",
                  )}
                >
                  <span
                    className="tw:hidden tw:text-[14px] tw:font-semibold tw:text-(--blue) tw:max-bsmd:block"
                    aria-hidden="true"
                  >
                    {columns[c]}
                  </span>
                  {row[c]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Who does what, before launch and each month. */
export function RhythmTable() {
  return (
    <StackTable
      caption="What Zonic Media does and what your business does on a Local Services Ads account"
      columns={RHYTHM.columns}
      rows={RHYTHM.rows.map((r) => [r.when, r.us, r.you])}
      strong={1}
    />
  );
}

/** What carries over when an account moves into Google Ads. */
export function MoveTable() {
  return (
    <StackTable
      caption="What happens to each part of a Local Services Ads account in the move to Google Ads"
      columns={MOVE.columns}
      rows={MOVE.rows}
      strong={2}
    />
  );
}

/* ----------------------------------------------------- comparison table */

export function CompareTable() {
  return (
    <div className="tw:overflow-x-auto tw:rounded-[28px] tw:bg-white tw:p-2 tw:max-bssm:rounded-[22px]">
      <table className="tw:w-full tw:min-w-[760px] tw:border-separate tw:border-spacing-0 tw:text-left">
        <caption className="tw:sr-only">
          Local Services Ads compared with Google Search ads and a Google
          Business Profile
        </caption>
        <thead>
          <tr>
            <th scope="col" className="tw:w-[180px] tw:p-4">
              <span className="tw:sr-only">Feature</span>
            </th>
            {COMPARE.columns.map((col, i) => (
              <th
                key={col}
                scope="col"
                className={cx(
                  "tw:p-4 tw:text-[17px] tw:font-medium",
                  i === 0
                    ? "tw:rounded-t-[20px] tw:bg-(--blue) tw:text-white"
                    : "tw:text-(--ink)",
                )}
              >
                <span className="tw:flex tw:items-center tw:gap-2">
                  {i === 0 ? (
                    <VerifiedMark className="tw:size-5 tw:flex-none" />
                  ) : null}
                  {col}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPARE.rows.map((row, r) => {
            const last = r === COMPARE.rows.length - 1;
            return (
              <tr key={row.label}>
                <th
                  scope="row"
                  className="tw:border-t tw:border-(--line) tw:p-4 tw:text-[15px] tw:font-semibold tw:text-(--muted)"
                >
                  {row.label}
                </th>
                {row.cells.map((cell, i) => (
                  <td
                    key={i}
                    className={cx(
                      "tw:border-t tw:p-4 tw:text-[16px]/[1.5]",
                      i === 0
                        ? cx(
                            "tw:border-white/60 tw:bg-(--blue-soft) tw:font-medium tw:text-(--ink)",
                            last && "tw:rounded-b-[20px]",
                          )
                        : "tw:border-(--line) tw:text-(--text)",
                    )}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* --------------------------------------------------------- process minis */

const MINI =
  "tw:mt-6 tw:rounded-[20px] tw:bg-(--panel) tw:p-4 tw:max-bssm:p-3.5";

function OwnerMini() {
  return (
    <div className={MINI} aria-hidden="true">
      {[
        {
          icon: <FiUser />,
          k: "Account owner",
          v: "Your Company",
          tone: "tw:bg-(--blue) tw:text-white",
        },
        {
          icon: <FiKey />,
          k: "Manager access",
          v: "Zonic Media",
          tone: "tw:bg-(--ink) tw:text-white",
        },
      ].map((row, i) => (
        <div
          key={row.k}
          className={cx(
            "tw:flex tw:items-center tw:gap-3",
            i > 0 && "tw:mt-2.5 tw:border-t tw:border-white tw:pt-2.5",
          )}
        >
          <span
            className={cx(
              "tw:grid tw:size-8 tw:flex-none tw:place-items-center tw:rounded-full tw:text-[14px]",
              row.tone,
            )}
          >
            {row.icon}
          </span>
          <span className="tw:min-w-0 tw:flex-1">
            <span className="tw:block tw:text-[12.5px] tw:text-(--muted)">
              {row.k}
            </span>
            <b className="tw:block tw:truncate tw:text-[14.5px] tw:font-medium tw:text-(--ink)">
              {row.v}
            </b>
          </span>
          {i === 0 ? (
            <span className="lsa-pop tw:grid tw:size-6 tw:place-items-center tw:rounded-full tw:bg-(--green) tw:text-white">
              <FiCheck className="tw:size-3.5 tw:[stroke-width:3.5]" />
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function VerifyMini() {
  const steps = [
    "Business details",
    "License",
    "Insurance",
    "Background checks",
  ];
  return (
    <div className={MINI} aria-hidden="true">
      <ul className="tw:grid tw:gap-2">
        {steps.map((s, i) => (
          <li
            key={s}
            className="tw:flex tw:items-center tw:gap-2.5 tw:text-[13.5px] tw:text-(--ink-2)"
          >
            <span
              className="lsa-step tw:grid tw:size-5 tw:flex-none tw:place-items-center tw:rounded-full tw:bg-(--green) tw:text-white"
              style={vars({ "--d": `${i * 0.7}s` })}
            >
              <FiCheck className="tw:size-3 tw:[stroke-width:3.5]" />
            </span>
            {s}
          </li>
        ))}
      </ul>
      <span className="lsa-badge-on tw:mt-3 tw:inline-flex tw:items-center tw:gap-1.5 tw:rounded-full tw:bg-white tw:px-2.5 tw:py-1 tw:text-[13px] tw:font-medium tw:text-[#1e8e3e]">
        <VerifiedMark className="tw:size-4" /> Google Verified
      </span>
    </div>
  );
}

function LeadMini() {
  const rows = [
    { icon: <FiPhone />, k: "New call", v: "Answered" },
    { icon: <FiMessageSquare />, k: "Message", v: "Replied" },
    { icon: <FiCalendar />, k: "Booking request", v: "Booked" },
  ];
  return (
    <div className={MINI} aria-hidden="true">
      <ul className="tw:grid tw:gap-2">
        {rows.map((r, i) => (
          <li
            key={r.k}
            className="tw:flex tw:items-center tw:gap-2.5 tw:rounded-[12px] tw:bg-white tw:px-3 tw:py-2"
          >
            <span className="tw:text-[14px] tw:text-(--blue)">{r.icon}</span>
            <span className="tw:text-[13.5px] tw:text-(--ink-2)">{r.k}</span>
            <span
              className="lsa-status tw:ml-auto tw:rounded-full tw:bg-(--green-soft) tw:px-2 tw:py-0.5 tw:text-[12px] tw:font-semibold tw:text-(--green)"
              style={vars({ "--d": `${i * 0.8}s` })}
            >
              {r.v}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ReportMini() {
  return (
    <div
      className={cx(MINI, "tw:flex tw:items-end tw:gap-4")}
      aria-hidden="true"
    >
      <span className="tw:flex tw:h-[76px] tw:flex-1 tw:items-end tw:gap-1.5">
        {[36, 48, 44, 62, 74, 90].map((h, i) => (
          <i
            key={i}
            className="lsa-bar tw:block tw:flex-1 tw:rounded-t-[5px] tw:bg-(--blue) tw:last:bg-(--gold)"
            style={vars({ height: `${h}%`, "--d": `${i * 0.12}s` })}
          />
        ))}
      </span>
      <span className="tw:grid tw:gap-1.5">
        <span className="tw:inline-flex tw:items-center tw:gap-1 tw:rounded-full tw:bg-white tw:px-2.5 tw:py-1 tw:text-[12.5px] tw:font-medium tw:text-(--ink)">
          <FiTrendingUp className="tw:text-(--green)" /> Booked jobs
        </span>
        <span className="tw:inline-flex tw:items-center tw:gap-1 tw:rounded-full tw:bg-white tw:px-2.5 tw:py-1 tw:text-[12.5px] tw:font-medium tw:text-(--ink)">
          <FiFileText className="tw:text-(--blue)" /> Credits tracked
        </span>
      </span>
    </div>
  );
}

export const STEP_MINIS = [OwnerMini, VerifyMini, LeadMini, ReportMini];

/* ----------------------------------------------------------- health check */

const STATUS_TONE: Record<string, string> = {
  Strong: "tw:bg-(--green-soft) tw:text-(--green)",
  Improving: "tw:bg-(--blue-soft) tw:text-(--blue)",
  "Fix first": "tw:bg-[#fdecea] tw:text-(--red)",
};

const BAR_TONE: Record<string, string> = {
  Strong: "tw:bg-(--green)",
  Improving: "tw:bg-(--blue)",
  "Fix first": "tw:bg-(--red)",
};

/** Example account review: bars fill, then each status appears. */
export function HealthCheck() {
  const c = RANKING.check;
  return (
    <div className="lsa-health tw:w-full tw:max-w-[440px] tw:rounded-[24px] tw:bg-white tw:p-6 tw:[box-shadow:var(--lift)] tw:max-bssm:rounded-[18px] tw:max-bssm:p-4">
      <div className="tw:flex tw:items-center tw:justify-between tw:gap-3">
        <span>
          <b className="tw:block tw:text-[17px] tw:font-medium tw:text-(--ink)">
            {c.title}
          </b>
          <span className="tw:text-[13px] tw:text-(--muted)">{c.sub}</span>
        </span>
        <span className="tw:grid tw:size-10 tw:place-items-center tw:rounded-full tw:bg-(--blue-soft) tw:text-(--blue)">
          <FiBarChart2 className="tw:size-5" />
        </span>
      </div>
      <ul className="tw:mt-5 tw:grid tw:gap-4">
        {c.rows.map((r, i) => (
          <li key={r.label}>
            <span className="tw:flex tw:items-center tw:justify-between tw:gap-3">
              <span className="tw:text-[14.5px] tw:font-medium tw:text-(--ink-2)">
                {r.label}
              </span>
              <span
                className={cx(
                  "lsa-status tw:rounded-full tw:px-2.5 tw:py-0.5 tw:text-[12px] tw:font-semibold",
                  STATUS_TONE[r.status],
                )}
                style={vars({ "--d": `${0.6 + i * 0.35}s` })}
              >
                {r.status}
              </span>
            </span>
            <span className="tw:mt-2 tw:block tw:h-2 tw:overflow-hidden tw:rounded-full tw:bg-(--panel)">
              <i
                className={cx(
                  "lsa-fill tw:block tw:h-full tw:rounded-full",
                  BAR_TONE[r.status],
                )}
                style={vars({
                  width: `${Math.round(r.level * 100)}%`,
                  "--d": `${i * 0.35}s`,
                })}
              />
            </span>
          </li>
        ))}
      </ul>
      <p className="tw:mt-5 tw:flex tw:items-center tw:gap-1.5 tw:text-[13px] tw:text-(--muted)">
        <FiArrowUpRight className="tw:flex-none" /> {c.caption}
      </p>
    </div>
  );
}

/* --------------------------------------------------- badge check list */

/** "What Google checks" list; only the ticks animate. */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="tw:mt-5 tw:grid tw:gap-3">
      {items.map((item, i) => (
        <li
          key={item}
          className="tw:flex tw:items-start tw:gap-3 tw:text-[16.5px]/[1.5] tw:text-(--ink-2)"
        >
          <span
            className="lsa-step tw:mt-0.5 tw:grid tw:size-6 tw:flex-none tw:place-items-center tw:rounded-full tw:bg-(--green) tw:text-white"
            style={vars({ "--d": `${i * 0.6}s` })}
            aria-hidden="true"
          >
            <FiCheck className="tw:size-3.5 tw:[stroke-width:3.5]" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------- trade listing */

/** A Local Services listing for one trade (trade section, 16 Dec 2026):
    the Google Verified badge, stars, the trade and a call button, with
    the listing's tagline under it. Decorative. */
export function TradeListing({
  trade,
  meta,
  tone,
}: {
  trade: string;
  meta: string;
  /** Avatar background, one per trade. */
  tone: string;
}) {
  return (
    <div
      className="tw:rounded-[18px] tw:border tw:border-(--line) tw:bg-white tw:px-4 tw:py-3.5"
      aria-hidden="true"
    >
      <span className="tw:text-[11.5px] tw:font-semibold tw:text-(--muted)">
        Sponsored · Local services
      </span>
      <span className="tw:mt-2.5 tw:flex tw:items-center tw:gap-3">
        <span
          className={cx(
            "tw:grid tw:size-10 tw:flex-none tw:place-items-center tw:rounded-full tw:text-[15px] tw:font-semibold",
            tone,
          )}
        >
          Y
        </span>
        <span className="tw:min-w-0">
          <b className="tw:block tw:text-[15px] tw:font-medium">Your Company</b>
          <span className="tw:mt-0.5 tw:flex tw:items-center tw:gap-1 tw:text-[12.5px] tw:font-semibold tw:text-[#1e8e3e]">
            <VerifiedMark className="tw:size-3.5 tw:flex-none" /> Google
            Verified
          </span>
          <span className="tw:mt-0.5 tw:flex tw:items-center tw:gap-1.5 tw:text-[12.5px] tw:text-(--muted)">
            <Stars /> {trade}
          </span>
        </span>
        <span className="tw:ml-auto tw:grid tw:size-9 tw:flex-none tw:place-items-center tw:rounded-full tw:bg-(--blue) tw:text-white">
          <FiPhone className="tw:size-4" />
        </span>
      </span>
      <span className="tw:mt-2.5 tw:block tw:border-t tw:border-(--line) tw:pt-2.5 tw:text-[12.5px] tw:text-(--ink-2)">
        {meta}
      </span>
    </div>
  );
}
