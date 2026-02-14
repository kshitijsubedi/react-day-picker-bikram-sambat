import { getDaysInBsMonth } from "../utils/bsMonthData.js";
import { fromBikramSambat, toBikramSambat } from "../utils/dateConversion.js";

/**
 * Returns the last day of the BS year for the given date.
 *
 * @param date The Gregorian date
 * @returns A Gregorian date representing the last day of Chaitra (month 11)
 */
export function endOfYear(date: Date): Date {
  const { year } = toBikramSambat(date);
  const lastMonth = 11; // Chaitra
  const day = getDaysInBsMonth(year, lastMonth);
  return fromBikramSambat({ year, month: lastMonth, day });
}
