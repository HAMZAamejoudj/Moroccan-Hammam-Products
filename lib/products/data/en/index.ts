import type { ProductDetail, ProductSlug } from "../../types";
import { blackSoapEn } from "./black-soap";
import { ghassoulEn } from "./ghassoul";
import { kessaEn } from "./kessa";
import { arganOilEn, pricklyPearOilEn } from "./argan-oil";
import {
  roseWaterEn,
  orangeBlossomWaterEn,
  nilaPowderEn,
  akerFassiEn,
} from "./floral-waters";
import { hammamKitsEn } from "./hammam-kits";

import {
  pricklyPearScrubEn,
  coffeeBodyScrubEn,
  cyperusRotundusOilEn,
  moroccanHennaPowderEn,
  moroccanKholEn,
  moroccanFootCreamEn,
  moroccanLipBalmEn,
  hjarLobanEn,
} from "./new-products";

export const productsEn: Record<ProductSlug, ProductDetail> = {
  "moroccan-black-soap": blackSoapEn,
  "ghassoul-clay": ghassoulEn,
  "kessa-exfoliating-gloves": kessaEn,
  "argan-oil": arganOilEn,
  "prickly-pear-seed-oil": pricklyPearOilEn,
  "rose-water": roseWaterEn,
  "orange-blossom-water": orangeBlossomWaterEn,
  "nila-powder": nilaPowderEn,
  "aker-fassi": akerFassiEn,
  "hammam-kits": hammamKitsEn,
  "prickly-pear-scrub": pricklyPearScrubEn,
  "coffee-body-scrub": coffeeBodyScrubEn,
  "cyperus-rotundus-oil": cyperusRotundusOilEn,
  "moroccan-henna-powder": moroccanHennaPowderEn,
  "moroccan-khol": moroccanKholEn,
  "moroccan-foot-cream": moroccanFootCreamEn,
  "moroccan-lip-balm": moroccanLipBalmEn,
  "hjar-loban": hjarLobanEn,
};
