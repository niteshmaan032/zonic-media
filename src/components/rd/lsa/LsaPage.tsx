import dynamic from "next/dynamic";
import Link from "next/link";
import {
  FiArrowRight,
  FiCheck,
  FiMail,
  FiMapPin,
  FiPhone,
  FiPlus,
  FiShield,
} from "react-icons/fi";

import "@/components/rd/dfw-kit/kit.css";
import "@/components/rd/industry/industry.css";
import "./lsa.css";

import Footer from "@/app/components/Footer";
import LenisIframeGuard from "@/app/components/LenisIframeGuard";
import RelatedServices from "@/app/components/RelatedServices";
import {
  CenterHead,
  LEAD,
  Pill,
  RowHead,
  Section,
  Strip,
  Wrap,
  cx,
} from "@/components/rd/dfw-kit/primitives";
import { AvatarPh, Sparks, TrustLogos } from "@/components/rd/dfw-kit/visuals";
import { Stage } from "@/components/rd/delaware/uiBits";
import { PricingSection } from "@/components/rd/home/HomePricing";
import { GradientBanner } from "@/components/rd/industry/GradientBanner";
import { HeroMarks, LINKS, RichText } from "@/components/rd/industry/ui";
import { SITE_CONTACT } from "@/shared/siteConfig";
import {
  BANNER,
  CHANGES,
  COMPARE,
  FAQ,
  HERO,
  HIRE,
  MOVE,
  PAGE_URL,
  PLAYS,
  PRICING,
  PROCESS,
  RANKING,
  REVIEW,
  REVIEW_ID,
  REVIEWS,
  RHYTHM,
  SERVICES,
  TRADES,
  WHAT,
} from "./content";
import {
  ChangeRail,
  CheckList,
  CompareTable,
  HealthCheck,
  HeroBento,
  MoveTable,
  RhythmTable,
  SERVICE_ICONS,
  STEP_MINIS,
  SerpMock,
  TradeListing,
  VerifiedMark,
} from "./lsaUi";

/* ---------------------------------------------------------------------------
   /services/local-service-ads-agency (30 Nov 2026).

   Owner brief: a Local Service Ads (LSA) agency page built from research
   (research_notes/LSA agency page/), with the /industries hero layout:
   copy on the left, a bento grid of four on the right. Home typography
   and palette, the /home2 hero background, UI cards instead of photos,
   no section reveals, the 26 Nov readable-text floor, phone and email
   only beside the form.

   Order: hero → what LSA is → management services → who does what each
   month → what changed in 2026 → what moves into Google Ads (both 29 Dec
   2026) → LSA vs Google Ads vs Business Profile → trades and badge checks
   → HVAC, plumbing and roofing → questions to ask an LSA agency (both
   16 Dec 2026) → launch steps → ranking
   factors → Google reviews → pricing
   (owner-locked; headings only) → FAQ → free LSA review → banner.
   Copy lives in ./content.ts.

   CTAs (owner, 1 Dec 2026: too few on the page): every section now ends
   with its own call to action, worded for that section. They lead to the
   free review form; a few add the phone, and the FAQ offers phone and
   email because the form follows it.
--------------------------------------------------------------------------- */

const ServiceLeadForm = dynamic(
  () => import("@/app/components/ServiceLeadForm"),
);

const REVIEW_HREF = `#${REVIEW_ID}`;
const REVIEWS_WIDGET =
  "https://cdn.trustindex.io/loader.js?bedc2ba73f755349bf36a19f52c";

const FACT_ICONS = [FiCheck, FiShield, FiMapPin];

const SERVICE_TONES = [
  "tw:bg-(--blue) tw:text-white",
  "tw:bg-(--gold) tw:text-(--ink)",
  "tw:bg-(--green) tw:text-white",
  "tw:bg-(--ink) tw:text-white",
  "tw:bg-(--blue-soft) tw:text-(--blue)",
  "tw:bg-(--red) tw:text-white",
];

function CallPill() {
  return (
    <Pill href={SITE_CONTACT.phoneHref} tone="outline" size="md" fullOnPhone>
      <FiPhone aria-hidden="true" /> Call {SITE_CONTACT.phoneDisplay}
    </Pill>
  );
}

/** A section's closing call to action: a button to the free review form,
    plus the phone or a short note. No heading, so the page's H2/H3
    outline stays the same. */
function SectionCta({
  label,
  note,
  call,
  center,
  tone = "ink",
  className,
}: {
  label: string;
  note?: string;
  call?: boolean;
  center?: boolean;
  tone?: "ink" | "blue";
  className?: string;
}) {
  return (
    <div
      className={cx(
        "tw:mt-8 tw:flex tw:flex-wrap tw:items-center tw:gap-x-4 tw:gap-y-3",
        center && "tw:justify-center",
        className,
      )}
    >
      <Pill href={REVIEW_HREF} tone={tone} arrow fullOnPhone>
        {label}
      </Pill>
      {call ? <CallPill /> : null}
      {note ? (
        <p className="tw:max-w-[36ch] tw:text-[16px]/[1.5] tw:text-(--text)">
          {note}
        </p>
      ) : null}
    </div>
  );
}

export function LsaPage() {
  // Phone and email only (owner, 26 Nov 2026: the office address stays in
  // the footer and on the contact page).
  const contactTiles = [
    {
      icon: <FiPhone />,
      small: "Talk to our LSA team",
      strong: SITE_CONTACT.phoneDisplay,
      href: SITE_CONTACT.phoneHref,
      tone: "tw:bg-(--blue) tw:text-white",
    },
    {
      icon: <FiMail />,
      small: "Email us",
      strong: SITE_CONTACT.email,
      href: SITE_CONTACT.emailHref,
      tone: "tw:bg-(--gold) tw:text-(--ink)",
    },
  ];

  return (
    <>
      <main className="dk-root ind-hcap lsa-root">
        {/* ============================================================ HERO */}
        <section
          className="tw:relative tw:isolate tw:overflow-clip tw:bg-[radial-gradient(circle_at_16%_12%,rgba(49,87,245,0.07),transparent_26%),radial-gradient(circle_at_88%_6%,rgba(110,80,247,0.065),transparent_22%),linear-gradient(180deg,#fdfdff_0%,#f9fbff_60%,#fff_100%)] tw:pt-36 tw:pb-(--sec-y) tw:max-bsmd:pt-[120px] tw:bslg:pt-[132px] tw:bslg:pb-[calc(var(--sec-y)+40px)]"
          aria-labelledby="lsa-h1"
        >
          <HeroMarks />
          <Wrap>
            <div className="tw:grid tw:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] tw:items-center tw:gap-14 tw:max-bsxl:gap-10 tw:max-bslg:grid-cols-1 tw:max-bslg:gap-12">
              <div className="tw:max-bslg:text-center">
                <Strip
                  as="h1"
                  id="lsa-h1"
                  size="heroWide"
                  className="tw:text-balance tw:bssm:text-[clamp(36px,3.85vw,56px)] tw:max-bslg:mx-auto tw:max-bslg:max-w-[760px]"
                >
                  {HERO.h1}
                </Strip>
                <p className="tw:mt-6 tw:max-w-[620px] tw:text-[19px]/[1.65] tw:font-normal tw:text-(--ink-2) tw:max-bslg:mx-auto">
                  {HERO.lead}
                </p>
                <div className="tw:mt-8 tw:flex tw:flex-wrap tw:gap-3 tw:max-bslg:justify-center">
                  <Pill href={REVIEW_HREF} fullOnPhone>
                    {HERO.cta}
                  </Pill>
                  <CallPill />
                </div>
                <TrustLogos
                  mapHref={SITE_CONTACT.mapHref}
                  size="row"
                  className="tw:mt-9 tw:justify-start! tw:gap-x-7! tw:max-bslg:justify-center!"
                />
              </div>
              <div className="tw:mx-auto tw:w-full tw:max-w-[600px]">
                <HeroBento />
              </div>
            </div>
          </Wrap>
        </section>

        {/* ========================================================= WHAT IS */}
        <Section labelledBy="lsa-what-h" tone="white">
          <Wrap>
            <div className="tw:grid tw:grid-cols-2 tw:items-center tw:gap-16 tw:max-bslg:grid-cols-1 tw:max-bslg:gap-10">
              <div>
                <Strip id="lsa-what-h" className="tw:text-balance">
                  {WHAT.title}
                </Strip>
                <p className={cx(LEAD, "tw:mt-6 tw:max-w-[60ch]")}>
                  {WHAT.answer}
                </p>
                <ul className="tw:mt-8 tw:grid tw:divide-y tw:divide-(--line) tw:border-y tw:border-(--line)">
                  {WHAT.facts.map((f, i) => {
                    const Icon = FACT_ICONS[i];
                    return (
                      <li
                        key={f.title}
                        className="tw:flex tw:items-start tw:gap-4 tw:py-5"
                      >
                        <span
                          className="tw:grid tw:size-11 tw:flex-none tw:place-items-center tw:rounded-[14px] tw:bg-(--blue-soft) tw:text-(--blue)"
                          aria-hidden="true"
                        >
                          <Icon className="tw:size-5" />
                        </span>
                        <span>
                          <h3 className="tw:text-[19px]/[1.3]">{f.title}</h3>
                          <p className="tw:mt-1.5 tw:text-[16.5px]/[1.6] tw:text-(--text)">
                            {f.body}
                          </p>
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <SectionCta label={WHAT.cta.label} note={WHAT.cta.note} />
              </div>
              <Stage>
                <SerpMock />
              </Stage>
            </div>
          </Wrap>
        </Section>

        {/* ======================================================== SERVICES */}
        <Section labelledBy="lsa-svc-h">
          <Wrap>
            <RowHead align="start">
              <div className="tw:min-w-0 tw:max-w-[780px] tw:flex-[1_1_560px]">
                <Strip id="lsa-svc-h" className="tw:text-balance">
                  {SERVICES.title}
                </Strip>
              </div>
              <div className="tw:max-w-[440px] tw:flex-[0_1_440px] tw:bslg:pt-2">
                <p className={LEAD}>{SERVICES.lead}</p>
                <div className="tw:mt-6">
                  <Pill href={REVIEW_HREF} arrow fullOnPhone>
                    {SERVICES.cta}
                  </Pill>
                </div>
              </div>
            </RowHead>
            <div className="tw:grid tw:grid-cols-3 tw:gap-6 tw:max-bslg:grid-cols-2 tw:max-bssm:grid-cols-1 tw:max-bssm:gap-4">
              {SERVICES.items.map((s, i) => {
                const Icon = SERVICE_ICONS[s.icon];
                return (
                  <article
                    key={s.title}
                    className="tw:flex tw:flex-col tw:rounded-(--r-xl) tw:bg-white tw:p-7 tw:max-bssm:p-6"
                  >
                    <span className="tw:flex tw:items-center tw:justify-between">
                      <span
                        className={cx(
                          "tw:grid tw:size-14 tw:place-items-center tw:rounded-[18px] tw:text-[22px]",
                          SERVICE_TONES[i % SERVICE_TONES.length],
                        )}
                        aria-hidden="true"
                      >
                        <Icon />
                      </span>
                      <span
                        className="tw:text-[15px] tw:font-semibold tw:text-(--muted)"
                        aria-hidden="true"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <h3 className="tw:mt-6 tw:text-[21px]/[1.25]">{s.title}</h3>
                    <p className="tw:mt-3 tw:mb-5 tw:text-[16.5px]/[1.6] tw:text-(--text)">
                      {s.desc}
                    </p>
                    <ul className="tw:mt-auto tw:grid tw:gap-2 tw:border-t tw:border-(--line) tw:pt-5">
                      {s.points.map((pt) => (
                        <li
                          key={pt}
                          className="tw:flex tw:items-center tw:gap-2.5 tw:text-[16px] tw:text-(--ink-2)"
                        >
                          <FiCheck
                            aria-hidden="true"
                            className="tw:size-5 tw:flex-none tw:rounded-full tw:bg-(--green-soft) tw:p-1 tw:text-(--green) tw:[stroke-width:3]"
                          />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </Wrap>
        </Section>

        {/* ============================================ MONTHLY WORK, WHO DOES WHAT */}
        <Section labelledBy="lsa-month-h" tone="white">
          <Wrap>
            <RowHead align="start">
              <div className="tw:min-w-0 tw:max-w-[780px] tw:flex-[1_1_560px]">
                <Strip id="lsa-month-h" className="tw:text-balance">
                  {RHYTHM.title}
                </Strip>
              </div>
              <p
                className={cx(
                  LEAD,
                  "tw:max-w-[440px] tw:flex-[0_1_440px] tw:bslg:pt-2",
                )}
              >
                {RHYTHM.lead}
              </p>
            </RowHead>
            <RhythmTable />
            <p className="tw:mt-6 tw:text-[16.5px]/[1.6] tw:text-(--text)">
              {RHYTHM.note}
            </p>
            <SectionCta label={RHYTHM.cta.label} />
          </Wrap>
        </Section>

        {/* ===================================================== 2026 CHANGES */}
        <Section labelledBy="lsa-new-h">
          <Wrap>
            <RowHead align="start">
              <div className="tw:min-w-0 tw:max-w-[760px] tw:flex-[1_1_560px]">
                <Strip id="lsa-new-h" className="tw:text-balance">
                  {CHANGES.title}
                </Strip>
              </div>
              <p
                className={cx(
                  LEAD,
                  "tw:max-w-[440px] tw:flex-[0_1_440px] tw:bslg:pt-2",
                )}
              >
                {CHANGES.lead}
              </p>
            </RowHead>
            <ChangeRail />
            <p className="tw:mt-6 tw:flex tw:items-start tw:gap-3 tw:rounded-[22px] tw:bg-white tw:px-6 tw:py-4 tw:text-[16.5px]/[1.6] tw:font-medium tw:text-(--ink)">
              <FiCheck
                aria-hidden="true"
                className="tw:mt-1 tw:size-5 tw:flex-none tw:text-(--blue) tw:[stroke-width:3]"
              />
              {CHANGES.note}
            </p>
            {/* Google's own pages as sources (16 Dec 2026); no visible date
                (owner rule). */}
            <p className="tw:mt-4 tw:text-[15px]/[1.6] tw:text-(--text)">
              Checked against Google&apos;s help pages:{" "}
              {CHANGES.sources.map((src, i) => (
                <span key={src.href}>
                  {i ? " · " : null}
                  <a
                    href={src.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tw:text-(--blue) tw:underline tw:underline-offset-2"
                  >
                    {src.label}
                  </a>
                </span>
              ))}
            </p>
            <SectionCta
              label={CHANGES.cta.label}
              note={CHANGES.cta.note}
              tone="blue"
            />
          </Wrap>
        </Section>

        {/* ============================================ MOVE INTO GOOGLE ADS */}
        <Section labelledBy="lsa-move-h" tone="white">
          <Wrap>
            <RowHead align="start">
              <div className="tw:min-w-0 tw:max-w-[780px] tw:flex-[1_1_560px]">
                <Strip id="lsa-move-h" className="tw:text-balance">
                  {MOVE.title}
                </Strip>
              </div>
              <p
                className={cx(
                  LEAD,
                  "tw:max-w-[440px] tw:flex-[0_1_440px] tw:bslg:pt-2",
                )}
              >
                {MOVE.lead}
              </p>
            </RowHead>
            <MoveTable />
            <p className="tw:mt-6 tw:text-[16.5px]/[1.6] tw:text-(--text)">
              {MOVE.note}
            </p>
            <SectionCta label={MOVE.cta} call />
          </Wrap>
        </Section>

        {/* ========================================================= COMPARE */}
        <Section labelledBy="lsa-cmp-h">
          <Wrap>
            <RowHead align="start">
              <div className="tw:min-w-0 tw:max-w-[780px] tw:flex-[1_1_560px]">
                <Strip id="lsa-cmp-h" className="tw:text-balance">
                  {COMPARE.title}
                </Strip>
              </div>
              <p
                className={cx(
                  LEAD,
                  "tw:max-w-[440px] tw:flex-[0_1_440px] tw:bslg:pt-2",
                )}
              >
                {COMPARE.lead}
              </p>
            </RowHead>
            <CompareTable />
            <p
              className={cx(
                "tw:mt-6 tw:max-w-[900px] tw:text-[16.5px]/[1.65] tw:text-(--text)",
                LINKS,
              )}
            >
              <RichText value={COMPARE.note} />
            </p>
            <div className="tw:mt-8 tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-x-10 tw:gap-y-5 tw:rounded-[28px] tw:bg-white tw:px-8 tw:py-7 tw:max-bssm:rounded-3xl tw:max-bssm:px-5 tw:max-bssm:py-6">
              <p className="tw:min-w-0 tw:max-w-[62ch] tw:flex-[1_1_420px] tw:text-[18px]/[1.55] tw:font-medium tw:text-(--ink)">
                {COMPARE.cta.text}
              </p>
              <Pill href={REVIEW_HREF} arrow fullOnPhone>
                {COMPARE.cta.label}
              </Pill>
            </div>
          </Wrap>
        </Section>

        {/* ========================================================== TRADES */}
        <Section labelledBy="lsa-trade-h" tone="white">
          <Wrap>
            <div className="tw:grid tw:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] tw:items-start tw:gap-12 tw:max-bslg:grid-cols-1 tw:max-bslg:gap-10">
              <div>
                <Strip id="lsa-trade-h" className="tw:text-balance">
                  {TRADES.title}
                </Strip>
                <p className={cx(LEAD, LINKS, "tw:mt-5 tw:max-w-[62ch]")}>
                  <RichText value={TRADES.lead} />
                </p>
                <ul className="tw:mt-7 tw:flex tw:flex-wrap tw:gap-2">
                  {TRADES.items.map((t) => (
                    <li key={t.href}>
                      <Link
                        href={t.href}
                        className="tw:group tw:inline-flex tw:items-center tw:gap-2 tw:rounded-full tw:bg-(--panel) tw:px-4 tw:py-2 tw:text-[15.5px] tw:font-medium tw:text-(--ink) tw:transition tw:hover:bg-(--ink) tw:hover:text-white"
                      >
                        {t.wave ? (
                          <i
                            className="tw:block tw:size-2 tw:flex-none tw:rounded-full tw:bg-(--gold)"
                            aria-hidden="true"
                          />
                        ) : null}
                        {t.label}
                        <FiArrowRight
                          aria-hidden="true"
                          className="tw:size-3.5 tw:transition tw:group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="tw:mt-5 tw:flex tw:items-center tw:gap-2.5 tw:text-[15px]/[1.5] tw:text-(--text)">
                  <i
                    className="tw:block tw:size-2.5 tw:flex-none tw:rounded-full tw:bg-(--gold)"
                    aria-hidden="true"
                  />
                  {TRADES.waveNote}
                </p>
              </div>
              <div className="tw:rounded-[32px] tw:bg-(--panel) tw:p-8 tw:max-bssm:rounded-3xl tw:max-bssm:p-6">
                <span className="tw:flex tw:items-center tw:gap-3">
                  <VerifiedMark className="tw:size-10 tw:flex-none" />
                  <h3 className="tw:text-[21px]/[1.3]">
                    {TRADES.checks.title}
                  </h3>
                </span>
                <CheckList items={TRADES.checks.items} />
                <p className="tw:mt-6 tw:border-t tw:border-(--line) tw:pt-5 tw:text-[15px]/[1.6] tw:text-(--text)">
                  {TRADES.checks.foot}
                </p>
                <div className="tw:mt-6">
                  <Pill href={REVIEW_HREF} tone="blue" size="md" fullOnPhone>
                    {TRADES.checks.cta}
                  </Pill>
                </div>
              </div>
            </div>
          </Wrap>
        </Section>

        {/* ================================================ HVAC, PLUMBING, ROOFING */}
        <Section labelledBy="lsa-plays-h">
          <Wrap>
            <RowHead align="start">
              <div className="tw:min-w-0 tw:max-w-[780px] tw:flex-[1_1_560px]">
                <Strip id="lsa-plays-h" className="tw:text-balance">
                  {PLAYS.title}
                </Strip>
              </div>
              <p
                className={cx(
                  LEAD,
                  "tw:max-w-[440px] tw:flex-[0_1_440px] tw:bslg:pt-2",
                )}
              >
                {PLAYS.lead}
              </p>
            </RowHead>
            <ul className="tw:grid tw:grid-cols-3 tw:gap-6 tw:max-bslg:grid-cols-1 tw:max-bssm:gap-4">
              {PLAYS.items.map((p) => (
                <li
                  key={p.trade}
                  className="tw:flex tw:flex-col tw:rounded-(--r-xl) tw:bg-white tw:p-7 tw:max-bssm:p-6"
                >
                  <TradeListing trade={p.trade} meta={p.meta} tone={p.tone} />
                  <h3 className="tw:mt-6 tw:text-[21px]/[1.25]">{p.title}</h3>
                  <p className="tw:mt-3 tw:text-[16.5px]/[1.6] tw:text-(--text)">
                    {p.body}
                  </p>
                  <p className="tw:mt-5 tw:text-[13px] tw:font-semibold tw:tracking-[0.14em] tw:text-(--muted) tw:uppercase">
                    Job types we set up
                  </p>
                  <ul className="tw:mt-3 tw:mb-6 tw:flex tw:flex-wrap tw:gap-2">
                    {p.jobs.map((j) => (
                      <li
                        key={j}
                        className="tw:rounded-full tw:bg-(--panel) tw:px-3.5 tw:py-1.5 tw:text-[15px] tw:font-medium tw:text-(--ink-2)"
                      >
                        {j}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={p.href}
                    className="tw:group tw:mt-auto tw:inline-flex tw:items-center tw:gap-2 tw:text-[15.5px] tw:font-medium tw:text-(--blue)"
                  >
                    {p.link}
                    <FiArrowRight
                      aria-hidden="true"
                      className="tw:transition-transform tw:group-hover:translate-x-[3px]"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <SectionCta label={PLAYS.cta} center className="tw:mt-10" />
          </Wrap>
        </Section>

        {/* ================================================ QUESTIONS TO ASK */}
        <Section labelledBy="lsa-hire-h" tone="white">
          <Wrap>
            <CenterHead id="lsa-hire-h" title={HIRE.title}>
              {HIRE.lead}
            </CenterHead>
            <ul className="tw:grid tw:grid-cols-3 tw:gap-5 tw:max-bslg:grid-cols-2 tw:max-bssm:grid-cols-1 tw:max-bssm:gap-3.5">
              {HIRE.items.map((item, i) => (
                <li
                  key={item.q}
                  className="tw:rounded-[24px] tw:bg-(--panel) tw:p-6 tw:max-bssm:p-5"
                >
                  <span className="tw:flex tw:items-start tw:gap-3">
                    <span
                      className="tw:grid tw:size-8 tw:flex-none tw:place-items-center tw:rounded-full tw:bg-(--ink) tw:text-[14px] tw:font-semibold tw:text-white"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <h3 className="tw:pt-0.5 tw:text-[19px]/[1.3]">{item.q}</h3>
                  </span>
                  <p className="tw:mt-3 tw:flex tw:items-start tw:gap-2 tw:text-[16px]/[1.55] tw:text-(--ink-2)">
                    <FiCheck
                      aria-hidden="true"
                      className="tw:mt-1 tw:size-4 tw:flex-none tw:text-(--green) tw:[stroke-width:3]"
                    />
                    {item.a}
                  </p>
                </li>
              ))}
            </ul>
            <SectionCta label={HIRE.cta} call center className="tw:mt-10" />
          </Wrap>
        </Section>

        {/* ========================================================= PROCESS */}
        <Section labelledBy="lsa-steps-h">
          <Wrap>
            <CenterHead id="lsa-steps-h" title={PROCESS.title}>
              {PROCESS.lead}
            </CenterHead>
            <ol className="tw:grid tw:grid-cols-2 tw:gap-6 tw:max-bslg:grid-cols-1 tw:max-bssm:gap-4">
              {PROCESS.steps.map((st, i) => {
                const Mini = STEP_MINIS[i];
                return (
                  <li
                    key={st.title}
                    className="tw:grid tw:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] tw:items-center tw:gap-6 tw:rounded-(--r-xl) tw:bg-white tw:p-7 tw:max-bsxl:grid-cols-1 tw:max-bsxl:gap-0 tw:max-bssm:p-6"
                  >
                    <div>
                      <span className="tw:flex tw:items-center tw:gap-3">
                        <span className="tw:grid tw:size-11 tw:place-items-center tw:rounded-full tw:bg-(--blue) tw:text-[16px] tw:font-semibold tw:text-white">
                          {i + 1}
                        </span>
                        <span className="tw:text-[13px] tw:font-semibold tw:tracking-[0.14em] tw:text-(--muted) tw:uppercase">
                          {st.tag}
                        </span>
                      </span>
                      <h3 className="tw:mt-5 tw:text-[22px]/[1.25]">
                        {st.title}
                      </h3>
                      <p className="tw:mt-2.5 tw:text-[16.5px]/[1.6] tw:text-(--text)">
                        {st.body}
                      </p>
                    </div>
                    <Mini />
                  </li>
                );
              })}
            </ol>
            <SectionCta label={PROCESS.cta} call center className="tw:mt-10" />
          </Wrap>
        </Section>

        {/* ========================================================= RANKING */}
        <Section labelledBy="lsa-rank-h" tone="white">
          <Wrap>
            {/* Text first in the HTML (and on phones); the card sits on the
                left from 992px. */}
            <div className="tw:grid tw:grid-cols-2 tw:items-center tw:gap-16 tw:max-bslg:grid-cols-1 tw:max-bslg:gap-10">
              <div className="tw:bslg:order-2">
                <Strip id="lsa-rank-h" className="tw:text-balance">
                  {RANKING.title}
                </Strip>
                <p className={cx(LEAD, "tw:mt-5 tw:max-w-[60ch]")}>
                  {RANKING.lead}
                </p>
                <ol className="tw:mt-7 tw:grid tw:gap-4">
                  {RANKING.factors.map((f, i) => (
                    <li
                      key={f.title}
                      className="tw:grid tw:grid-cols-[36px_minmax(0,1fr)] tw:gap-4"
                    >
                      <span
                        className="tw:grid tw:size-9 tw:place-items-center tw:rounded-full tw:border-[1.5px] tw:border-(--line) tw:text-[15px] tw:font-semibold tw:text-(--blue)"
                        aria-hidden="true"
                      >
                        {i + 1}
                      </span>
                      <span>
                        <h3 className="tw:text-[19px]/[1.3]">{f.title}</h3>
                        <p className="tw:mt-1 tw:text-[16.5px]/[1.6] tw:text-(--text)">
                          {f.body}
                        </p>
                      </span>
                    </li>
                  ))}
                </ol>
                <SectionCta label={RANKING.cta} tone="blue" />
              </div>
              <Stage>
                <HealthCheck />
              </Stage>
            </div>
          </Wrap>
        </Section>

        {/* ========================================================= REVIEWS */}
        <Section labelledBy="lsa-rev-h">
          <Wrap>
            <RowHead align="start">
              <div className="tw:min-w-0 tw:max-w-[820px] tw:flex-[1_1_480px]">
                <Strip id="lsa-rev-h" className="tw:text-balance">
                  {REVIEWS.title}
                </Strip>
                <p className={cx(LEAD, "tw:mt-4")}>{REVIEWS.lead}</p>
              </div>
              <div className="tw:relative tw:flex-none tw:pt-2">
                <span className="tw:flex tw:items-center">
                  <AvatarPh tone="a" ring="var(--bg)" size={70} />
                  <AvatarPh tone="b" ring="var(--bg)" size={70} />
                  <AvatarPh tone="c" ring="var(--bg)" size={70} />
                  <AvatarPh tone="d" ring="var(--bg)" size={70} />
                </span>
                <Sparks className="tw:absolute tw:-top-[34px] tw:-right-16 tw:w-[120px] tw:max-bsmd:hidden" />
              </div>
            </RowHead>
            <div className="tw:flex tw:min-h-[360px] tw:flex-col tw:justify-center tw:rounded-(--r-xl) tw:bg-white tw:px-6 tw:py-7 tw:max-bssm:px-3 tw:max-bssm:py-5">
              <LenisIframeGuard widgetScriptSrc={REVIEWS_WIDGET} />
            </div>
            <SectionCta label={REVIEWS.cta} call center className="tw:mt-10" />
          </Wrap>
        </Section>

        {/* ========================================================= PRICING */}
        <PricingSection
          path={PAGE_URL}
          copy={PRICING}
          idPrefix="lsa"
          ctaHref={REVIEW_HREF}
          ctaLabel={HERO.cta}
        />

        {/* ============================================================= FAQ */}
        <Section labelledBy="lsa-faq-h" tone="white">
          <Wrap>
            <CenterHead id="lsa-faq-h" title={FAQ.title}>
              {FAQ.lead}
            </CenterHead>
            <div className="tw:mx-auto tw:max-w-[1080px] tw:rounded-[32px] tw:bg-(--panel) tw:px-11 tw:py-2 tw:max-bsmd:px-6 tw:max-bsmd:py-1 tw:max-bssm:rounded-3xl tw:max-bssm:px-5">
              {FAQ.items.map((item, i) => (
                <details
                  key={item.q}
                  open={i === 0}
                  className="tw:group tw:border-t tw:border-(--line) tw:first:border-t-0"
                >
                  <summary className="tw:flex tw:cursor-pointer tw:items-center tw:justify-between tw:gap-5 tw:py-[22px] tw:text-(--ink)">
                    <h3 className="tw:text-xl/[1.35] tw:font-medium tw:tracking-[-0.01em] tw:max-bsmd:text-[18px]">
                      {item.q}
                    </h3>
                    <FiPlus
                      aria-hidden="true"
                      className="tw:size-[22px] tw:flex-none tw:transition-transform tw:duration-200 tw:group-open:rotate-45"
                    />
                  </summary>
                  <p className="tw:max-w-[76ch] tw:pb-[22px] tw:text-[17px]/[1.65] tw:text-(--text)">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
            {/* The form follows, so this one offers phone and email. */}
            <div className="tw:mt-10 tw:flex tw:flex-wrap tw:items-center tw:justify-center tw:gap-3 tw:text-center">
              <p className="tw:mb-1 tw:w-full tw:text-[18px]/[1.5] tw:font-medium tw:text-balance tw:text-(--ink)">
                {FAQ.cta}
              </p>
              <CallPill />
              <Pill
                href={SITE_CONTACT.emailHref}
                tone="outline"
                size="md"
                fullOnPhone
              >
                <FiMail aria-hidden="true" /> Email Our Team
              </Pill>
            </div>
          </Wrap>
        </Section>

        {/* ===================================================== FREE REVIEW */}
        <Section
          id={REVIEW_ID}
          labelledBy="lsa-review-h"
          className="tw:scroll-mt-24"
        >
          <Wrap flushOnPhone>
            <div className="tw:grid tw:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] tw:items-start tw:gap-12 tw:rounded-[48px] tw:bg-white tw:px-12 tw:py-14 tw:max-bslg:grid-cols-1 tw:max-bslg:gap-10 tw:max-bslg:px-10 tw:max-bssm:rounded-[28px] tw:max-bssm:px-4 tw:max-bssm:py-10">
              <div>
                <Strip
                  id="lsa-review-h"
                  size="card"
                  className="tw:text-balance"
                >
                  {REVIEW.title}
                </Strip>
                <p className={cx(LEAD, "tw:mt-5")}>{REVIEW.lead}</p>
                <ul className="tw:mt-7 tw:grid tw:grid-cols-2 tw:gap-x-6 tw:gap-y-3 tw:max-bssm:grid-cols-1">
                  {REVIEW.points.map((t) => (
                    <li
                      key={t}
                      className="tw:flex tw:items-center tw:gap-3 tw:text-[16px]/[1.35] tw:text-(--ink-2)"
                    >
                      <FiCheck
                        aria-hidden="true"
                        className="tw:size-6 tw:flex-none tw:rounded-full tw:bg-(--green-soft) tw:p-[5px] tw:text-(--green) tw:[stroke-width:3]"
                      />
                      {t}
                    </li>
                  ))}
                </ul>
                <ul className="tw:mt-9 tw:grid tw:gap-3">
                  {contactTiles.map((t) => (
                    <li key={t.small}>
                      <a
                        href={t.href}
                        className="tw:flex tw:items-center tw:gap-3.5 tw:rounded-[20px] tw:border tw:border-(--line) tw:p-4 tw:transition tw:hover:-translate-y-0.5 tw:hover:border-(--ink)"
                      >
                        <span
                          className={cx(
                            "tw:grid tw:size-11 tw:flex-none tw:place-items-center tw:rounded-[14px] tw:text-[18px]",
                            t.tone,
                          )}
                          aria-hidden="true"
                        >
                          {t.icon}
                        </span>
                        <span className="tw:min-w-0">
                          <small className="tw:block tw:text-[13.5px] tw:text-(--muted)">
                            {t.small}
                          </small>
                          <strong className="tw:mt-0.5 tw:block tw:text-[16px]/[1.4] tw:font-medium tw:break-words tw:text-(--ink)">
                            {t.strong}
                          </strong>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tw:w-full">
                <ServiceLeadForm {...REVIEW.form} />
              </div>
            </div>
          </Wrap>
        </Section>

        {/* ========================================================== BANNER */}
        <GradientBanner
          id="lsa-close-h"
          title={BANNER.title}
          lead={BANNER.lead}
          cta={HERO.cta}
          ctaHref={REVIEW_HREF}
        />
      </main>
      <RelatedServices current={PAGE_URL} />
      <Footer />
    </>
  );
}
