import type { FormatOptions as DateFnsFormatOptions } from "date-fns";

import type { DateLibOptions } from "react-day-picker";
import {
  BS_MONTHS,
  BS_WEEKDAYS_ENGLISH_LONG,
  BS_WEEKDAYS_ENGLISH_NARROW,
  BS_WEEKDAYS_NEPALI_LONG,
  BS_WEEKDAYS_NEPALI_NARROW,
} from "../utils/constants.js";
import { toBikramSambat } from "../utils/dateConversion.js";

/** Options for formatting dates in the BS calendar. */
export type FormatOptions = DateFnsFormatOptions;

function getBsMonthName(monthIndex: number, useEnglish: boolean): string {
  const month = BS_MONTHS[monthIndex];
  return useEnglish ? month.english : month.nepali;
}

function getBsDayName(
  date: Date,
  narrow: boolean,
  useEnglish: boolean,
): string {
  const dayOfWeek = date.getDay();
  if (narrow) {
    return useEnglish
      ? BS_WEEKDAYS_ENGLISH_NARROW[dayOfWeek]
      : BS_WEEKDAYS_NEPALI_NARROW[dayOfWeek];
  }
  return useEnglish
    ? BS_WEEKDAYS_ENGLISH_LONG[dayOfWeek]
    : BS_WEEKDAYS_NEPALI_LONG[dayOfWeek];
}

function formatBsDate(
  date: Date | undefined,
  formatStr: string,
  localeCode?: string,
): string {
  const bsDate = date ? toBikramSambat(date) : undefined;
  if (!bsDate) return "";

  const useEnglish = localeCode?.startsWith("en") ?? false;

  // Year-only token (e.g., "y", "yy", "yyyy")
  const yearTokenMatch = formatStr.match(/^(\s*)(y+)(\s*)$/);
  if (yearTokenMatch) {
    const [, leading = "", yearToken, trailing = ""] = yearTokenMatch;
    const year = bsDate.year.toString();
    let formattedYear: string;
    if (yearToken.length === 1) {
      formattedYear = year;
    } else if (yearToken.length === 2) {
      formattedYear = year.slice(-2).padStart(2, "0");
    } else {
      formattedYear = year.padStart(yearToken.length, "0");
    }
    return `${leading}${formattedYear}${trailing}`;
  }

  switch (formatStr) {
    case "LLLL yyyy":
    case "LLLL y":
      return `${getBsMonthName(bsDate.month, useEnglish)} ${bsDate.year}`;

    case "LLLL":
      return getBsMonthName(bsDate.month, useEnglish);

    case "yyyy-MM-dd":
      return `${bsDate.year}-${(bsDate.month + 1).toString().padStart(2, "0")}-${bsDate.day.toString().padStart(2, "0")}`;

    case "yyyy-MM":
      return `${bsDate.year}-${(bsDate.month + 1).toString().padStart(2, "0")}`;

    case "d":
      return bsDate.day.toString();

    case "PPP":
      return `${getBsMonthName(bsDate.month, useEnglish)} ${bsDate.day}, ${bsDate.year}`;

    case "PPPP":
      if (!date) return "";
      return `${getBsDayName(date, false, useEnglish)}, ${getBsMonthName(bsDate.month, useEnglish)} ${bsDate.day}, ${bsDate.year}`;

    case "cccc":
      return date ? getBsDayName(date, false, useEnglish) : "";

    case "cccccc":
      return date ? getBsDayName(date, true, useEnglish) : "";

    default:
      return `${bsDate.day}/${bsDate.month + 1}/${bsDate.year}`;
  }
}

/**
 * Formats a BS calendar date using a subset of date-fns tokens.
 *
 * Returns Latin digits — the DateLib wrapper handles Devanagari conversion
 * automatically when `numerals: "deva"` is set.
 *
 * Month names are Nepali by default; they switch to English when
 * the locale code starts with "en".
 */
export function format(
  date: Date,
  formatStr: string,
  options?: DateFnsFormatOptions,
): string {
  const extendedOptions = options as DateLibOptions;

  // Time tokens — delegate to Intl
  if (formatStr.includes("hh:mm") || formatStr.includes("a")) {
    return new Intl.DateTimeFormat(extendedOptions?.locale?.code ?? "ne-NP", {
      hour: "numeric",
      minute: "numeric",
      hour12: formatStr.includes("a"),
    }).format(date);
  }

  return formatBsDate(
    date,
    formatStr,
    extendedOptions?.locale?.code ?? "ne-NP",
  );
}
