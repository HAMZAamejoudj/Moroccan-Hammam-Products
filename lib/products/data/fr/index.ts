import type { ProductDetail, ProductSlug } from "../../types";
import { blackSoapFr } from "./black-soap";
import { ghassoulFr } from "./ghassoul";
import { kessaFr } from "./kessa";
import { arganOilFr } from "./argan-oil";
import { floralWatersFr } from "./floral-waters";
import { hammamKitsFr } from "./hammam-kits";

import {
  pricklyPearScrubFr,
  coffeeBodyScrubFr,
  cyperusRotundusOilFr,
  moroccanHennaPowderFr,
  moroccanKholFr,
  moroccanFootCreamFr,
  moroccanLipBalmFr,
  hjarLobanFr,
} from "./new-products";

export const productsFr: Record<ProductSlug, ProductDetail> = {
  "moroccan-black-soap": blackSoapFr,
  "ghassoul-clay": ghassoulFr,
  "kessa-exfoliating-gloves": kessaFr,
  "argan-and-prickly-pear-oil": arganOilFr,
  "rose-water-nila-aker-fassi": floralWatersFr,
  "hammam-kits": hammamKitsFr,
  "prickly-pear-scrub": pricklyPearScrubFr,
  "coffee-body-scrub": coffeeBodyScrubFr,
  "cyperus-rotundus-oil": cyperusRotundusOilFr,
  "moroccan-henna-powder": moroccanHennaPowderFr,
  "moroccan-khol": moroccanKholFr,
  "moroccan-foot-cream": moroccanFootCreamFr,
  "moroccan-lip-balm": moroccanLipBalmFr,
  "hjar-loban": hjarLobanFr,
};

