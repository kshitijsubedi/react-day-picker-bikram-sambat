import { fromBikramSambat, toBikramSambat } from "../utils/dateConversion.js";

/**
 * Returns the start of the day by roundtripping through BS conversion.
 *
 * @param date The Gregorian date
 * @returns A Gregorian date at midnight representing the same BS day
 */
export function startOfDay(date: Date): Date {
  const { year, month, day } = toBikramSambat(date);
  return fromBikramSambat({ year, month, day });
}
