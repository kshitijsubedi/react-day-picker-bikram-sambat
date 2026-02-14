import type { Interval } from "date-fns";

import { fromBikramSambat, toBikramSambat } from "../utils/dateConversion.js";

/**
 * Returns the start of each BS year within the given interval.
 *
 * @param interval The interval whose years should be returned
 * @returns An array of Gregorian dates for the 1st of Baisakh of each BS year
 */
export function eachYearOfInterval(interval: Interval): Date[] {
  const start = toBikramSambat(new Date(interval.start));
  const end = toBikramSambat(new Date(interval.end));

  if (end.year < start.year) {
    return [];
  }

  const years: Date[] = [];
  for (let year = start.year; year <= end.year; year++) {
    years.push(fromBikramSambat({ year, month: 0, day: 1 }));
  }
  return years;
}
