import { getDaysInBsMonth } from "../utils/bsMonthData.js";
import { fromBikramSambat, toBikramSambat } from "../utils/dateConversion.js";

/**
 * Returns the last day of the BS month for the given date.
 *
 * @param date The Gregorian date
 * @returns A Gregorian date representing the last day of the BS month
 */
export function endOfMonth(date: Date): Date {
  const { year, month } = toBikramSambat(date);
  const day = getDaysInBsMonth(year, month);
  return fromBikramSambat({ year, month, day });
}
