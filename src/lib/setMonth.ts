import { getDaysInBsMonth } from "../utils/bsMonthData.js";
import { fromBikramSambat, toBikramSambat } from "../utils/dateConversion.js";

/**
 * Sets the BS month (0-indexed) on the given date, clamping the day if needed.
 *
 * @param date The Gregorian date
 * @param month The 0-indexed BS month to set
 * @returns A new Gregorian date with the BS month set
 */
export function setMonth(date: Date, month: number): Date {
  const bs = toBikramSambat(date);
  const monthLength = getDaysInBsMonth(bs.year, month);
  const newDay = Math.min(bs.day, monthLength);
  return fromBikramSambat({ year: bs.year, month, day: newDay });
}
