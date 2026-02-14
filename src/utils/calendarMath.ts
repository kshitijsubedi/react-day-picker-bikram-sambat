import type { BikramSambatDate } from "./BikramSambatDate.js";
import { getDaysInBsMonth } from "./bsMonthData.js";
import {
  BS_MONTHS,
  BS_WEEKDAYS_ENGLISH_LONG,
  BS_WEEKDAYS_ENGLISH_SHORT,
  BS_WEEKDAYS_NEPALI_LONG,
  BS_WEEKDAYS_NEPALI_SHORT,
} from "./constants.js";

/** Returns the month name for a 0-indexed month. */
export function getMonthName(monthIndex: number, locale: string): string {
  const month = BS_MONTHS[monthIndex];
  return locale === "ne" ? month.nepali : month.english;
}

/** Returns the month code for a 0-indexed month. */
export function getMonthCode(monthIndex: number): string {
  return BS_MONTHS[monthIndex].code;
}

/** Returns the day of the week (0 = Sunday). */
export function getWeekday(date: Date): number {
  return date.getDay();
}

/** Returns the full weekday name. */
export function getWeekdayName(weekday: number, locale: string): string {
  return locale === "ne"
    ? BS_WEEKDAYS_NEPALI_LONG[weekday]
    : BS_WEEKDAYS_ENGLISH_LONG[weekday];
}

/** Returns the short weekday name. */
export function getWeekdayShort(weekday: number, locale: string): string {
  return locale === "ne"
    ? BS_WEEKDAYS_NEPALI_SHORT[weekday]
    : BS_WEEKDAYS_ENGLISH_SHORT[weekday];
}

/** Returns the 1-based day-of-year for a BS date, using the lookup table. */
export function dayOfYear(bsDate: BikramSambatDate): number {
  let dayCount = bsDate.day;
  for (let i = 0; i < bsDate.month; i++) {
    dayCount += getDaysInBsMonth(bsDate.year, i);
  }
  return dayCount;
}

/** Returns the week-of-year (1-based) for a BS date. */
export function weekOfYear(bsDate: BikramSambatDate): number {
  return Math.ceil(dayOfYear(bsDate) / 7);
}
