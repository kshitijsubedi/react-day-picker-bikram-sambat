import {
  differenceInDays,
  type GetWeekOptions,
  getWeek as getWeekFns,
} from "date-fns";

import { fromBikramSambat, toBikramSambat } from "../utils/dateConversion.js";

import { startOfWeek } from "./startOfWeek.js";

/**
 * Returns the week number for the given date in the BS calendar.
 *
 * @param date The Gregorian date
 * @param options Options (weekStartsOn defaults to 0 = Sunday)
 * @returns The BS week number
 */
export function getWeek(date: Date, options?: GetWeekOptions): number {
  const weekStartsOn = options?.weekStartsOn ?? 0;
  const bsDate = toBikramSambat(date);
  const currentWeekStart = startOfWeek(date, { weekStartsOn });

  // First day of the current BS year
  const firstDayOfYear = fromBikramSambat({
    year: bsDate.year,
    month: 0,
    day: 1,
  });

  const firstWeekStart = startOfWeek(firstDayOfYear, { weekStartsOn });

  // If date is before the first week of its year
  if (date < firstWeekStart) {
    return getWeekFns(date, { weekStartsOn, firstWeekContainsDate: 1 });
  }

  // If date falls into the first week of the NEXT BS year
  const nextYearFirstDay = fromBikramSambat({
    year: bsDate.year + 1,
    month: 0,
    day: 1,
  });
  const nextYearFirstWeekStart = startOfWeek(nextYearFirstDay, {
    weekStartsOn,
  });
  if (date >= nextYearFirstWeekStart) {
    return 1;
  }

  const daysSinceFirstWeek = differenceInDays(
    currentWeekStart,
    firstWeekStart,
  );
  return Math.floor(daysSinceFirstWeek / 7) + 1;
}
