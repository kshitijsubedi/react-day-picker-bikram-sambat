import { toBikramSambat } from "../utils/dateConversion.js";

/**
 * Returns the 0-indexed BS month for the given date.
 *
 * @param date The Gregorian date
 * @returns The BS month (0 = Baisakh, 11 = Chaitra)
 */
export function getMonth(date: Date): number {
  return toBikramSambat(date).month;
}
