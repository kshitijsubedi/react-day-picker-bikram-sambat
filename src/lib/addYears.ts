import { getDaysInBsMonth } from "../utils/bsMonthData.js";
import { fromBikramSambat, toBikramSambat } from "../utils/dateConversion.js";

/**
 * Adds the specified number of years to the given date in the BS calendar.
 *
 * @param date The starting Gregorian date
 * @param amount The number of years to add (can be negative)
 * @returns A new Gregorian date with the years added
 */
export function addYears(date: Date, amount: number): Date {
  const bs = toBikramSambat(date);
  const newYear = bs.year + amount;
  const monthLength = getDaysInBsMonth(newYear, bs.month);
  const newDay = Math.min(bs.day, monthLength);

  return fromBikramSambat({ year: newYear, month: bs.month, day: newDay });
}
