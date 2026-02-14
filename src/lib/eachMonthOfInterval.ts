import type { Interval } from "date-fns";

import { fromBikramSambat, toBikramSambat } from "../utils/dateConversion.js";

/**
 * Returns the start of each BS month within the given interval.
 *
 * @param interval The interval whose months should be returned
 * @returns An array of Gregorian dates, one for the 1st of each BS month
 */
export function eachMonthOfInterval(interval: Interval): Date[] {
  const start = toBikramSambat(new Date(interval.start));
  const end = toBikramSambat(new Date(interval.end));
  const dates: Date[] = [];

  let currentYear = start.year;
  let currentMonth = start.month;

  while (
    currentYear < end.year ||
    (currentYear === end.year && currentMonth <= end.month)
  ) {
    dates.push(
      fromBikramSambat({ year: currentYear, month: currentMonth, day: 1 }),
    );

    currentMonth++;
    if (currentMonth > 11) {
      currentMonth = 0;
      currentYear++;
    }
  }

  return dates;
}
