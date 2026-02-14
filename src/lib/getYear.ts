import { toBikramSambat } from "../utils/dateConversion.js";

/**
 * Returns the BS year for the given date.
 *
 * @param date The Gregorian date
 * @returns The BS year (e.g., 2081)
 */
export function getYear(date: Date): number {
  return toBikramSambat(date).year;
}
