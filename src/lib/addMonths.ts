import { getDaysInBsMonth } from "../utils/bsMonthData.js";
import { fromBikramSambat, toBikramSambat } from "../utils/dateConversion.js";

/**
 * Adds the specified number of months to the given date in the BS calendar.
 *
 * @param date The starting Gregorian date
 * @param amount The number of months to add (can be negative)
 * @returns A new Gregorian date with the months added
 */
export function addMonths(date: Date, amount: number): Date {
  const bs = toBikramSambat(date);
  let newMonth = bs.month + amount;
  const yearAdjustment = Math.floor(newMonth / 12);
  newMonth = newMonth % 12;
  if (newMonth < 0) {
    newMonth += 12;
  }

  const newYear = bs.year + yearAdjustment;
  const monthLength = getDaysInBsMonth(newYear, newMonth);
  const newDay = Math.min(bs.day, monthLength);

  return fromBikramSambat({ year: newYear, month: newMonth, day: newDay });
}
