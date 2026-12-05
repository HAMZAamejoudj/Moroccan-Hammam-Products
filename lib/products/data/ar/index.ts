import type { ProductDetail, ProductSlug } from "../../types";
import { blackSoapAr } from "./black-soap";
import { ghassoulAr } from "./ghassoul";
import { kessaAr } from "./kessa";
import { arganOilAr, pricklyPearOilAr } from "./argan-oil";
import {
  roseWaterAr,
  orangeBlossomWaterAr,
  nilaPowderAr,
  akerFassiAr,
} from "./floral-waters";
import { hammamKitsAr } from "./hammam-kits";

import {
  pricklyPearScrubAr,
  coffeeBodyScrubAr,
  cyperusRotundusOilAr,
  moroccanHennaPowderAr,
  moroccanKholAr,
  moroccanFootCreamAr,
  moroccanLipBalmAr,
  hjarLobanAr,
} from "./new-products";

export const productsAr: Record<ProductSlug, ProductDetail> = {
  "moroccan-black-soap": blackSoapAr,
  "ghassoul-clay": ghassoulAr,
  "kessa-exfoliating-gloves": kessaAr,
  "argan-oil": arganOilAr,
  "prickly-pear-seed-oil": pricklyPearOilAr,
  "rose-water": roseWaterAr,
  "orange-blossom-water": orangeBlossomWaterAr,
  "nila-powder": nilaPowderAr,
  "aker-fassi": akerFassiAr,
  "hammam-kits": hammamKitsAr,
  "prickly-pear-scrub": pricklyPearScrubAr,
  "coffee-body-scrub": coffeeBodyScrubAr,
  "cyperus-rotundus-oil": cyperusRotundusOilAr,
  "moroccan-henna-powder": moroccanHennaPowderAr,
  "moroccan-khol": moroccanKholAr,
  "moroccan-foot-cream": moroccanFootCreamAr,
  "moroccan-lip-balm": moroccanLipBalmAr,
  "hjar-loban": hjarLobanAr,
};
