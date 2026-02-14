import { fromBikramSambat, toBikramSambat } from "../utils/dateConversion.js";

/**
 * Returns the first day of the BS year (1st Baisakh) for the given date.
 *
 * @param date The Gregorian date
 * @returns A Gregorian date representing the 1st of Baisakh
 */
export function startOfYear(date: Date): Date {
  const { year } = toBikramSambat(date);
  return fromBikramSambat({ year, month: 0, day: 1 });
}
