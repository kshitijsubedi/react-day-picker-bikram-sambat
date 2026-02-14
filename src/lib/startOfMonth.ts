import { fromBikramSambat, toBikramSambat } from "../utils/dateConversion.js";

/**
 * Returns the first day of the BS month for the given date.
 *
 * @param date The Gregorian date
 * @returns A Gregorian date representing the 1st of the BS month
 */
export function startOfMonth(date: Date): Date {
  const { year, month } = toBikramSambat(date);
  return fromBikramSambat({ year, month, day: 1 });
}
