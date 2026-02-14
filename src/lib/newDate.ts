import { fromBikramSambat } from "../utils/dateConversion.js";
import { isBikramSambatDateValid } from "../utils/isBikramSambatDateValid.js";

/**
 * Creates a new Gregorian date from BS year, month index, and day.
 *
 * @param year The BS year
 * @param monthIndex The 0-based BS month index (0 = Baisakh)
 * @param date The day of the month (1-based)
 * @returns The corresponding Gregorian date
 */
export function newDate(year: number, monthIndex: number, date: number): Date {
  if (!isBikramSambatDateValid({ year, month: monthIndex, day: date })) {
    throw new Error("Invalid Bikram Sambat date");
  }
  return fromBikramSambat({ year, month: monthIndex, day: date });
}
