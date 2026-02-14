import type { BikramSambatDate } from "./BikramSambatDate.js";
import {
  BS_END_YEAR,
  BS_START_YEAR,
  getDaysInBsMonth,
} from "./bsMonthData.js";

/** Checks whether a Bikram Sambat date is valid. */
export function isBikramSambatDateValid(bsDate: BikramSambatDate): boolean {
  const { year, month, day } = bsDate;
  if (year < BS_START_YEAR || year > BS_END_YEAR) return false;
  if (month < 0 || month > 11) return false;
  if (day < 1 || day > getDaysInBsMonth(year, month)) return false;
  return true;
}
