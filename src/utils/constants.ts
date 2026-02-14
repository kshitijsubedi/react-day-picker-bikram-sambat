export const BS_MONTHS = [
  { code: "baisakh", nepali: "बैशाख", english: "Baishakh" },
  { code: "jestha", nepali: "जेठ", english: "Jestha" },
  { code: "asar", nepali: "असार", english: "Asar" },
  { code: "shrawan", nepali: "श्रावण", english: "Shrawan" },
  { code: "bhadau", nepali: "भदौ", english: "Bhadrau" },
  { code: "ashwin", nepali: "अशोजन", english: "Ashwin" },
  { code: "kartik", nepali: "कार्तिक", english: "Kartik" },
  { code: "mangsir", nepali: "मंसिर", english: "Mangsir" },
  { code: "poush", nepali: "पौष", english: "Poush" },
  { code: "magh", nepali: "माघ", english: "Magh" },
  { code: "falgun", nepali: "फाल्गुन", english: "Falgun" },
  { code: "chaitra", nepali: "चैत्र", english: "Chaitra" },
] as const;

export const BS_MONTH_NAMES_NEPALI: readonly string[] = BS_MONTHS.map(
  (m) => m.nepali,
);
export const BS_MONTH_NAMES_ENGLISH: readonly string[] = BS_MONTHS.map(
  (m) => m.english,
);
export const BS_MONTH_CODES: readonly string[] = BS_MONTHS.map((m) => m.code);

export const BS_WEEKDAYS_NEPALI_SHORT: readonly string[] = [
  "आइत",
  "सोम",
  "मंगल",
  "बुध",
  "बिहि",
  "शुक्र",
  "शनि",
];

export const BS_WEEKDAYS_NEPALI_LONG: readonly string[] = [
  "आइतवार",
  "सोमवार",
  "मंगलवार",
  "बुधवार",
  "बिहिवार",
  "शुक्रवार",
  "शनिवार",
];

export const BS_WEEKDAYS_ENGLISH_SHORT: readonly string[] = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];

export const BS_WEEKDAYS_ENGLISH_LONG: readonly string[] = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const BS_WEEKDAYS_ENGLISH_NARROW: readonly string[] = [
  "S",
  "M",
  "T",
  "W",
  "T",
  "F",
  "S",
];

export const BS_WEEKDAYS_NEPALI_NARROW: readonly string[] = [
  "आ",
  "सो",
  "मं",
  "बु",
  "बि",
  "शु",
  "श",
];

export const DEVANAGARI_NUMERALS: readonly string[] = [
  "०",
  "१",
  "२",
  "३",
  "४",
  "५",
  "६",
  "७",
  "८",
  "९",
];

export const BS_ERA_STRING = "वि.सं.";
