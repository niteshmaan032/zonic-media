import Link from "next/link";
import type { ReactNode } from "react";
import { FiArrowRight, FiBookOpen } from "react-icons/fi";
import {
  cx,
  LEAD,
  RowHead,
  Section,
  Strip,
  TickList,
  Wrap,
} from "./primitives";

/* Answer sections for the location pages (28 Dec 2026). Each block answers
   one question a searcher has before hiring (which town first, what a cheap
   plan should include, city or suburbs), in text a search engine or an AI
   assistant can quote. Three layouts:
     cards  2–4 short text cards
     table  comparison table (rows stack on phones)
     list   heading and text on the left, ticked checklist on the right
   Text only, no photos (location-page rule). Every page passes its own
   content; nothing here is shared between pages. */

type GuideBase = {
  /** Heading id, unique on the page. */
  id: string;
  /** Where the page template places the block (default "services"). */
  at?: "services" | "band" | "faq";
  h2: string;
  lead: ReactNode;
};

export type GuideBlock = GuideBase &
  (
    | {
        layout: "cards";
        cards: {
          title: string;
          body: ReactNode;
          href?: string;
          link?: string;
        }[];
      }
    | { layout: "table"; head: string[]; rows: ReactNode[][] }
    | {
        layout: "list";
        /** Extra paragraphs under the lead. */
        more?: ReactNode[];
        listTitle: string;
        points: ReactNode[];
      }
  );

const LINKS =
  "tw:[&_a]:font-medium tw:[&_a]:text-(--blue) tw:[&_a]:underline tw:[&_a]:decoration-(--blue)/35 tw:[&_a]:underline-offset-[3px] tw:[&_a:hover]:decoration-(--blue)";

const COLS: Record<number, string> = {
  2: "tw:grid-cols-2",
  3: "tw:grid-cols-3",
  4: "tw:grid-cols-4 tw:max-bs2xl:grid-cols-2",
  5: "tw:grid-cols-3",
  6: "tw:grid-cols-3",
};

export function GuideSection({ block }: { block: GuideBlock }) {
  const headId = `guide-${block.id}`;

  if (block.layout === "list")
    return (
      <Section labelledBy={headId}>
        <Wrap flushOnPhone>
          <div className="tw:grid tw:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] tw:items-center tw:gap-14 tw:rounded-(--r-xl) tw:bg-white tw:p-11 tw:max-bslg:grid-cols-1 tw:max-bslg:gap-8 tw:max-bssm:px-[22px] tw:max-bssm:py-8">
            <div>
              <Strip id={headId} size="card" className="tw:text-balance">
                {block.h2}
              </Strip>
              <p className={cx(LEAD, LINKS, "tw:mt-6 tw:max-w-[58ch]")}>
                {block.lead}
              </p>
              {block.more?.map((p, i) => (
                <p
                  key={i}
                  className={cx(LEAD, LINKS, "tw:mt-4 tw:max-w-[58ch]")}
                >
                  {p}
                </p>
              ))}
            </div>
            <div
              className={cx(
                LINKS,
                "tw:rounded-3xl tw:bg-(--panel) tw:p-8 tw:max-bssm:p-6",
              )}
            >
              <h3 className="tw:text-[23px]/[1.25] tw:max-bssm:text-[21px]">
                {block.listTitle}
              </h3>
              <TickList
                items={block.points}
                className="tw:mt-5 tw:gap-3.5 tw:border-t tw:border-(--line) tw:pt-5 tw:text-(--ink-2)"
              />
            </div>
          </div>
        </Wrap>
      </Section>
    );

  return (
    <Section labelledBy={headId}>
      <Wrap>
        <RowHead align="start">
          <div className="tw:min-w-0 tw:max-w-[860px] tw:flex-[1_1_560px]">
            <Strip id={headId} size="card" className="tw:text-balance">
              {block.h2}
            </Strip>
          </div>
          <p
            className={cx(LEAD, LINKS, "tw:max-w-[520px] tw:flex-[0_1_520px]")}
          >
            {block.lead}
          </p>
        </RowHead>

        {block.layout === "cards" ? (
          <div
            className={cx(
              "tw:grid tw:gap-6 tw:max-bslg:grid-cols-2 tw:max-bsmd:grid-cols-1 tw:max-bssm:gap-4",
              COLS[block.cards.length] ?? "tw:grid-cols-3",
            )}
          >
            {block.cards.map((c) => (
              <article
                key={c.title}
                className="tw:flex tw:flex-col tw:rounded-(--r-xl) tw:bg-white tw:p-8 tw:max-bssm:p-6"
              >
                <h3 className="tw:text-[23px]/[1.2] tw:max-bssm:text-[21px]">
                  {c.title}
                </h3>
                <p
                  className={cx(
                    LINKS,
                    "tw:mt-4 tw:grow tw:border-t tw:border-(--line) tw:pt-4 tw:text-[17px]/[1.65] tw:text-(--text)",
                  )}
                >
                  {c.body}
                </p>
                {c.href ? (
                  <Link
                    href={c.href}
                    className="tw:group tw:mt-5 tw:inline-flex tw:items-center tw:gap-2 tw:text-base tw:font-medium tw:text-(--blue)"
                  >
                    {c.link}
                    <FiArrowRight
                      aria-hidden="true"
                      className="tw:transition-transform tw:group-hover:translate-x-[3px]"
                    />
                  </Link>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          <div
            className={cx(
              LINKS,
              "tw:overflow-hidden tw:rounded-(--r-xl) tw:bg-white tw:px-9 tw:py-4 tw:max-bssm:px-[22px]",
            )}
          >
            <table className="tw:w-full tw:border-collapse tw:text-left tw:max-bsmd:block">
              <thead className="tw:max-bsmd:sr-only">
                <tr>
                  {block.head.map((h) => (
                    <th
                      key={h}
                      scope="col"
                      className="tw:py-5 tw:pr-6 tw:align-bottom tw:text-base tw:font-semibold tw:text-(--ink)"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="tw:max-bsmd:block">
                {block.rows.map((row, r) => (
                  <tr
                    key={r}
                    className="tw:border-t tw:border-(--line) tw:max-bsmd:block tw:max-bsmd:py-5 tw:max-bsmd:first:border-t-0"
                  >
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th
                          key={i}
                          scope="row"
                          className="tw:w-[24%] tw:py-5 tw:pr-6 tw:align-top tw:text-lg/[1.35] tw:font-semibold tw:text-(--ink) tw:max-bsmd:block tw:max-bsmd:w-auto tw:max-bsmd:py-0 tw:max-bsmd:text-xl/[1.3]"
                        >
                          {cell}
                        </th>
                      ) : (
                        <td
                          key={i}
                          data-label={block.head[i]}
                          className="tw:py-5 tw:pr-6 tw:align-top tw:text-[17px]/[1.6] tw:text-(--text) tw:max-bsmd:mt-3 tw:max-bsmd:block tw:max-bsmd:p-0 tw:max-bsmd:before:block tw:max-bsmd:before:text-[15px] tw:max-bsmd:before:font-semibold tw:max-bsmd:before:text-(--ink) tw:max-bsmd:before:content-[attr(data-label)]"
                        >
                          {cell}
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Wrap>
    </Section>
  );
}

/** All blocks for one slot of the page template. */
export function GuideSlot({
  blocks,
  at,
}: {
  blocks?: GuideBlock[];
  at: NonNullable<GuideBlock["at"]>;
}) {
  return (
    <>
      {blocks
        ?.filter((b) => (b.at ?? "services") === at)
        .map((b) => (
          <GuideSection key={b.id} block={b} />
        ))}
    </>
  );
}

export type ReadingLinks = {
  title: string;
  items: { href: string; label: string }[];
};

/** Links to the page's supporting articles and pages, under the FAQ. */
export function RelatedReading({ reading }: { reading?: ReadingLinks }) {
  if (!reading) return null;
  return (
    <nav
      aria-label={reading.title}
      className="tw:mx-auto tw:mt-6 tw:max-w-[1080px] tw:rounded-[32px] tw:bg-white tw:px-11 tw:py-9 tw:max-bsmd:px-6 tw:max-bssm:rounded-3xl tw:max-bssm:px-5 tw:max-bssm:py-7"
    >
      <h3 className="tw:text-[23px]/[1.25] tw:max-bssm:text-[21px]">
        {reading.title}
      </h3>
      <ul className="tw:mt-5 tw:grid tw:grid-cols-2 tw:gap-x-8 tw:gap-y-3.5 tw:max-bsmd:grid-cols-1">
        {reading.items.map((r) => (
          <li key={r.href}>
            <Link
              href={r.href}
              className="tw:inline-flex tw:items-start tw:gap-3 tw:text-[17px]/[1.45] tw:font-medium tw:text-(--ink) tw:hover:text-(--blue)"
            >
              <FiBookOpen
                aria-hidden="true"
                className="tw:mt-1 tw:size-[17px] tw:flex-none tw:text-(--blue)"
              />
              {r.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
