import { tampaUi } from "./flTampaUi";
import { orlandoUi } from "./flOrlandoUi";
import { miamiUi } from "./flMiamiUi";
import { jacksonvilleUi } from "./flJacksonvilleUi";
import { fortLauderdaleUi } from "./flFortLauderdaleUi";
import { sarasotaUi } from "./flSarasotaUi";
import { stPetersburgUi } from "./flStPetersburgUi";
import { fortMyersUi } from "./flFortMyersUi";
import { dePpcUi } from "./dePpcUi";
import type { DelawareKind, FlCityKind, FlCityUi } from "./types";

/* Florida city digital marketing pages (18 Nov 2026): each city's UI set,
   picked by page kind. The template asks here instead of carrying a branch
   per city. */
const FL_CITY_UI: Record<FlCityKind, FlCityUi> = {
  "fl-tampa": tampaUi,
  "fl-orlando": orlandoUi,
  "fl-miami": miamiUi,
  "fl-jacksonville": jacksonvilleUi,
  "fl-fort-lauderdale": fortLauderdaleUi,
  "fl-sarasota": sarasotaUi,
  "fl-st-petersburg": stPetersburgUi,
  "fl-fort-myers": fortMyersUi,
};

/* Later pages built the same way (16 Dec 2026: Delaware PPC). */
const PAGE_UI: Partial<Record<DelawareKind, FlCityUi>> = {
  ...FL_CITY_UI,
  "de-ppc": dePpcUi,
};

export function cityUi(kind: DelawareKind): FlCityUi | null {
  return PAGE_UI[kind] ?? null;
}
