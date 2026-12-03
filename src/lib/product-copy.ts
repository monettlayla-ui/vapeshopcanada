/**
 * Our own wording for products people are already searching for. It replaces the imported
 * description on the product page and sets that page's search title and snippet.
 * `slugs[0]` is the main page; any other slugs are identical repeat listings that point
 * search engines to it. Facts here come from the product data: do not add unverified claims.
 */
export type ProductCopy = {
  slugs: string[];
  seoTitle: string;
  metaDescription: string;
  intro: string[];
  features: string[];
  inBox?: string[];
};

const COPY: ProductCopy[] = [
  {
    slugs: ["uwell-caliburn-g3-pod-vape-device"],
    seoTitle: "UWell Caliburn G3 Pod Vape in Canada",
    metaDescription:
      "Order the UWell Caliburn G3 in Canada: 900mAh battery, up to 25W, OLED screen, 2ml top-fill pods and Type-C charging. Two pods are in the box.",
    intro: [
      "The UWell Caliburn G3 is a compact refillable pod vape that follows the popular Caliburn G2. It has one button and a simple setup, so it suits people moving to pods for the first time as well as experienced vapers.",
      "It runs from 5W to 25W, which covers mouth to lung and restricted direct to lung vaping. The OLED screen shows your power setting and puff record, and a dial lets you tune the airflow.",
    ],
    features: [
      "900mAh built-in rechargeable battery",
      "Maximum output of 25W",
      "OLED display with puff record and trigger lock",
      "Draw or button activated",
      "2ml top-fill pods with an e-liquid viewing window",
      "Magnetic pod connection and Type-C charging",
      "Aluminium alloy body, 115.5 x 24 x 13.9 mm",
    ],
    inBox: ["Caliburn G3 pod system", "0.6 ohm and 0.9 ohm Caliburn G3 pods", "Type-C charging cable", "Lanyard", "User manual"],
  },
  {
    slugs: ["uwell-caliburn-g3-pro-pod-vape-device"],
    seoTitle: "UWell Caliburn G3 Pro Pod Vape in Canada",
    metaDescription:
      "UWell Caliburn G3 Pro in Canada with a 1000mAh battery, up to 35W, a large screen, 2ml top-fill pods and Type-C charging. Includes 0.4 and 1.2 ohm pods.",
    intro: [
      "The Caliburn G3 Pro is the more powerful member of the Caliburn G3 family. It pairs a 1000mAh battery with output up to 35W in a zinc alloy body.",
      "A large screen keeps your vaping details in view, and you can fire it by drawing or with the button. The 0.4 ohm and 1.2 ohm pods in the box give you two styles of vaping to start with.",
    ],
    features: [
      "1000mAh built-in rechargeable battery",
      "Maximum output of 35W",
      "Draw or button activated",
      "2ml top-fill pods with integrated mesh coils",
      "Magnetic pod connection and e-liquid viewing window",
      "Type-C charging, 123 x 27 x 17 mm",
    ],
    inBox: ["Caliburn G3 Pro pod system", "0.4 ohm and 1.2 ohm Caliburn G3 pods", "Type-C charging cable", "Lanyard", "User manual"],
  },
  {
    slugs: ["uwell-caliburn-g3-pro-koko-pod-vape-device"],
    seoTitle: "UWell Caliburn G3 Pro Koko in Canada",
    metaDescription:
      "UWell Caliburn G3 Pro Koko in Canada: 1250mAh battery, 1.8 inch TFT screen with themes, fine-tune airflow, up to 35W and 2ml G3 pods.",
    intro: [
      "The Caliburn G3 Pro Koko is a short, wide take on the Caliburn that slips easily into a pocket. It is the first in the Caliburn series with fine-tune airflow adjustment.",
      "Its 1.8 inch TFT screen lets you switch themes, and it takes the replacement pods made for the G3 series, so refills are easy to match.",
    ],
    features: [
      "1250mAh built-in rechargeable battery",
      "Maximum output of 35W",
      "1.8 inch TFT display",
      "Draw activated with fine-tune airflow",
      "2ml top-fill G3 pods",
      "PCTG and zinc alloy body, 79.15 x 49.5 x 19.5 mm",
    ],
    inBox: ["Caliburn G3 Pro Koko pod system", "0.4 ohm and 0.9 ohm Caliburn G3 pods", "Type-C charging cable", "Lanyard", "User manual"],
  },
  {
    slugs: ["dr-dabber-switch-vaporizer-taxes-extra", "dr-dabber-switch-vaporizer-taxes-extra-2"],
    seoTitle: "Dr. Dabber Switch Vaporizer in Canada",
    metaDescription:
      "Dr. Dabber Switch induction vaporizer in Canada for dry herb and oil, with a glass percolator, ceramic induction cups and a self-cleaning mode. Black.",
    intro: [
      "The Dr. Dabber Switch is a desktop vaporizer for both dry herb and oil. It heats by induction, which warms the cup quickly and evenly with fewer hot spots. It is available in black.",
      "Crystal mode runs a high heat cycle to burn off residue, which helps when you change between oil and leaf modes.",
    ],
    features: [
      "Induction heating with ceramic coated cups",
      "Self-cleaning crystal mode",
      "Pass-through charging, with a full charge in about 1 hour",
      "Up to about 150 uses per charge for the average user",
      "25 LED standby settings",
    ],
    inBox: [
      "Dr. Dabber Switch and battery pack",
      "Borosilicate glass percolator attachment",
      "Ceramic induction cups for oil and dry herb",
      "Ceramic flower filter",
      "Dab tool and carb cap, tweezers and silicone container",
      "Charging cable, adapter and carrying box",
    ],
  },
  {
    slugs: [
      "dr-dabber-switch-2-vaporizer-taxes-extra",
      "dr-dabber-switch-2-vaporizer-taxes-extra-2",
      "dr-dabber-switch-2-vaporizer-taxes-extra-3",
    ],
    seoTitle: "Dr. Dabber Switch 2 Vaporizer in Canada",
    metaDescription:
      "Dr. Dabber Switch 2 in Canada: all-round induction heating, a 20mm quartz insert, three dynamic heating modes and app control. 36W charger included.",
    intro: [
      "The Switch 2 is Dr. Dabber's updated induction e-rig. It heats the insert from the sides and base at the same rate, with no atomizer to wear out.",
      "The 20mm quartz insert holds much more than the original Switch. A sapphire insert is sold separately.",
    ],
    features: [
      "All-round induction heating",
      "Descent mode lowers the temperature during a draw",
      "Ascent mode raises it gradually",
      "Steady mode holds one temperature",
      "Dr. Dabber app for temperature profiles, session times and lights",
    ],
    inBox: [
      "Dr. Dabber Switch 2",
      "Quartz insert, carb cap and glass attachment",
      "Dr. Dabber Drop",
      "36W charger and charging cable",
    ],
  },
  {
    slugs: [
      "arizer-solo-iii-v2-portable-vaporizer-taxes-extra",
      "arizer-solo-iii-v2-portable-vaporizer-taxes-extra-2",
      "arizer-solo-iii-v2-portable-vaporizer-taxes-extra-3",
    ],
    seoTitle: "Arizer Solo 3 (Solo III V2) in Canada",
    metaDescription:
      "Arizer Solo III V2.0 portable dry herb vaporizer in Canada, with a colour display, session and on-demand modes, glass vapour path and USB-C charging.",
    intro: [
      "The Arizer Solo III V2.0, often called the Solo 3, is Arizer's most powerful portable dry herb vaporizer. It uses hybrid heating, about 80% convection and 20% conduction, with a glass vapour path.",
      "Choose session mode with preset temperatures or on-demand mode with a live display. It comes in Intergalactic or Sea of Green.",
    ],
    features: [
      "Large colour display with precise temperature control",
      "Session and on-demand modes",
      "Up to 3 hours of battery life per charge",
      "USB-C PD charging, and it can be used while charging",
      "XL glass tubes with larger capacity and more airflow",
    ],
    inBox: [
      "Solo III V2.0 vaporizer and owner's manual",
      "USB-C charger",
      "XL and standard glass aroma tubes, clear and frosted",
      "Silicone stem caps and travel tubes",
      "Stirring tool and filter screens",
    ],
  },
  {
    slugs: ["utillian-5-wax-pen-concentrate-vape-device"],
    seoTitle: "Utillian 5 Wax Pen in Canada",
    metaDescription:
      "Utillian 5 concentrate pen in Canada with a 1500mAh battery, four voltage settings, twisted kanthal and triple titanium coils and a stainless steel body.",
    intro: [
      "The Utillian 5 is a pen vaporizer for wax concentrates with a large battery and two coil styles. The twisted kanthal coil handles small and large loads, while the triple titanium coil is made for bigger ones.",
      "There are four voltage settings. The lower two favour flavour and the higher two give bigger clouds, depending on the coil you use.",
    ],
    features: [
      "1500mAh battery with Micro USB charging",
      "Voltage settings of 2.2V, 2.4V, 2.6V and 2.8V",
      "Black ceramic wicking rods",
      "Stainless steel body, 12.6 x 2.2 cm",
    ],
    inBox: ["Utillian 5 kit", "Twisted kanthal coil and triple titanium coil", "O-rings and packing tool", "USB charging cord"],
  },
  {
    slugs: [
      "utillian-5-v3-wax-pen-vaporizer-taxes-extra",
      "utillian-5-v3-wax-pen-vaporizer-taxes-extra-2",
      "utillian-5-v3-wax-pen-vaporizer-taxes-extra-3",
      "utillian-5-v3-wax-pen-vaporizer-taxes-extra-4",
    ],
    seoTitle: "Utillian 5 V3 Wax Pen in Canada",
    metaDescription:
      "Utillian 5 V3 concentrate pen in Canada with a 1500mAh battery, four voltage settings and two coils. An earlier model: the V4 is now available.",
    intro: [
      "The Utillian 5 V3 is the earlier version of this concentrate pen. It has been phased out now that the V4 is available.",
      "V3 brought an updated heating element, an improved ceramic mouthpiece, a loading tool and a splash guard. An optional Utillian 5 water bubbler fits on the mouthpiece.",
    ],
    features: ["1500mAh battery with USB charging", "Four voltage settings", "Durable PVD coating"],
    inBox: ["Utillian 5 V3 wax pen kit", "Twisted kanthal coil", "Triple titanium coil", "USB cable"],
  },
  {
    slugs: [
      "utillian-5-v4-wax-pen-vaporizer-taxes-extra",
      "utillian-5-v4-wax-pen-vaporizer-taxes-extra-2",
      "utillian-5-v4-wax-pen-vaporizer-taxes-extra-3",
    ],
    seoTitle: "Utillian 5 V4 Wax Pen with USB-C in Canada",
    metaDescription:
      "Utillian 5 V4 concentrate pen in Canada with USB-C charging, adjustable airflow, four voltage settings, two heating elements and a ceramic mouthpiece.",
    intro: [
      "The Utillian 5 V4 is the current version of this concentrate pen. The redesign adds USB-C charging, adjustable airflow and a revised heating chamber.",
      "Its black ceramic mouthpiece has a built-in loading tool and splash guard. An optional Utillian 5 water bubbler fits on top.",
    ],
    features: ["USB-C charging", "Four voltage settings", "Adjustable airflow", "Durable PVD coating"],
    inBox: [
      "Utillian 5 V4 wax pen kit",
      "Twisted kanthal coil and triple titanium coil",
      "USB-C cable",
      "3 mouthpiece seals and 6 atomizer cap O-rings",
    ],
  },
  {
    slugs: [
      "pax-plus-vaporizer-complete-starter-kits-taxes-extra",
      "pax-plus-vaporizer-complete-starter-kits-taxes-extra-2",
      "pax-plus-vaporizer-complete-starter-kits-taxes-extra-3",
    ],
    seoTitle: "PAX Plus Vaporizer Kits in Canada",
    metaDescription:
      "PAX Plus vaporizer in Canada as a Starter Kit for dry herb or a Complete Kit for dry herb and concentrates. Four heating modes and 22 second heat-up.",
    intro: [
      "The PAX Plus is a pocket vaporizer sold in two kits. The Starter Kit is for dry herb. The Complete Kit also handles concentrates with its concentrate insert.",
      "Two oven lids let you change the bowl size, and the 3D oven screen lifts out for cleaning.",
    ],
    features: [
      "Four heating modes: Stealth, Efficiency, Flavor and Boost",
      "22 second heat-up time",
      "Over two hours of continuous battery life per charge",
      "Removable 3D oven screen",
    ],
    inBox: [
      "Starter Kit: PAX Plus, flat and raised mouthpieces, oven lid, oven screen, wire brush and charge cable",
      "Complete Kit adds: concentrate insert, half-pack oven lid, multi-tool and 3 oven screens",
    ],
  },
  {
    slugs: ["pax-mini-portable-vaporizer-taxes-extra", "pax-mini-portable-vaporizer-taxes-extra-2"],
    seoTitle: "PAX Mini Vaporizer in Canada",
    metaDescription:
      "PAX Mini pocket dry herb vaporizer in Canada with one-button control, 22 second heat-up, a magnetic oven lid and over two hours of battery life.",
    intro: [
      "The PAX Mini puts the main features of a PAX dry herb vaporizer into a smaller body. One button runs it, and it is easy to keep clean.",
    ],
    features: [
      "22 second heat-up time",
      "Over two hours of continuous battery life per charge",
      "Removable 3D oven screen",
      "Magnetic oven lid",
    ],
    inBox: ["PAX Mini vaporizer", "Flat and raised mouthpieces", "Oven lid", "Charge cable"],
  },
  {
    slugs: ["pax-flow-portable-vaporizer", "pax-flow-portable-vaporizer-2"],
    seoTitle: "PAX FLOW Portable Vaporizer in Canada",
    metaDescription:
      "PAX FLOW dry herb vaporizer in Canada with hybrid heating, a wider airpath, five heat modes and USB-C charging to full in under 40 minutes.",
    intro: [
      "PAX FLOW is a pocket dry herb vaporizer with a redesigned airpath that gives up to six times the draw strength of earlier PAX models.",
      "Its hybrid oven combines conduction and convection and adjusts to how you pack it. The side oven door comes off completely for loading and cleaning.",
    ],
    features: [
      "Hybrid heating with real-time temperature control",
      "Five heat modes",
      "Detachable side oven door and accessible airpath",
      "USB-C charging, full in under 40 minutes",
    ],
  },
  {
    slugs: ["pax-3-portable-vaporizer-complete-kit-taxes-extra", "pax-3-portable-vaporizer-complete-kit-taxes-extra-2"],
    seoTitle: "PAX 3 Complete Kit Vaporizer in Canada",
    metaDescription:
      "PAX 3 Complete Kit in Canada for dry herb and extracts, with conduction heating, 22 second heat-up, temperature settings and extra accessories.",
    intro: [
      "The PAX 3 is a small, discreet vaporizer for dry herb and extracts. A conduction oven heats gently and evenly, and temperature settings let you balance flavour and vapour.",
    ],
    features: ["Conduction oven", "22 second heat-up time", "Selectable temperature settings"],
    inBox: [
      "PAX 3 device, flat and raised mouthpieces, standard oven lid, USB charger and maintenance kit",
      "Half-pack oven lid, concentrate insert, keychain multi-tool and 3 screens",
    ],
  },
  {
    slugs: ["level-x-boost-g2-base-1000-device"],
    seoTitle: "Level X Boost G2 Device 1000mAh in Canada",
    metaDescription:
      "Level X Boost G2 base device in Canada with a 1000mAh battery, Boost, Standard and Eco modes, indicators and Type-C fast charging.",
    intro: [
      "The Level X Boost G2 base is the rechargeable device for the Level X G2 pod system. Used with a Boost G2 pod, it unlocks three modes along with battery and e-liquid indicators.",
      "The G2 battery works only with Boost G2 pods.",
    ],
    features: [
      "1000mAh rechargeable battery with Type-C cable",
      "Boost mode: dual mesh coil, 23W",
      "Standard mode: dual mesh coil, 17W",
      "Eco mode: alternating single mesh coil, 11W",
      "46.1 x 41.35 x 25.2 mm",
    ],
  },
];

const bySlug = new Map(COPY.flatMap((c) => c.slugs.map((slug) => [slug, c] as const)));

export const productCopy = (slug: string): ProductCopy | undefined => bySlug.get(slug);

/** True for a repeat listing whose search page is another slug, so it is left out of the sitemap. */
export const isRepeatListing = (slug: string): boolean => {
  const c = bySlug.get(slug);
  return c !== undefined && c.slugs[0] !== slug;
};
