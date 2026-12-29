/*
 * TRAVEL AND TOURISM MARKETING AGENCY (live since 26 Oct 2026). Industry
 * template with the background-video hero; the copy, FAQs and sources live
 * in the content file.
 */

import { IndustryTemplate } from "@/components/rd/industry/IndustryTemplate";
import { CONTENT } from "@/components/rd/industry/content/travel-and-tourism-marketing-agency";
import { IndustrySchema, draftMetadata } from "@/components/rd/industry/route";

export const metadata = draftMetadata(CONTENT);

export default function Page() {
  return (
    <>
      <IndustrySchema c={CONTENT} />
      <IndustryTemplate c={CONTENT} />
    </>
  );
}
