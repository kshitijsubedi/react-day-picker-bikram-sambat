import { getDaysInBsMonth } from "../utils/bsMonthData.js";
import { fromBikramSambat, toBikramSambat } from "../utils/dateConversion.js";

/**
 * Sets the BS year on the given date, clamping the day if needed.
 *
 * @param date The Gregorian date
 * @param year The BS year to set
 * @returns A new Gregorian date with the BS year set
 */
export function setYear(date: Date, year: number): Date {
  const bs = toBikramSambat(date);
  const monthLength = getDaysInBsMonth(year, bs.month);
  const newDay = Math.min(bs.day, monthLength);
  return fromBikramSambat({ year, month: bs.month, day: newDay });
}
