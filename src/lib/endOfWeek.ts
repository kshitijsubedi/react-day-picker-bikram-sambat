import { type EndOfWeekOptions, endOfWeek as endOfWeekFns } from "date-fns";

/**
 * Returns the end of the week for the given date.
 *
 * @param date The Gregorian date
 * @param options Options (weekStartsOn defaults to 0 = Sunday for Nepal)
 * @returns The end of the week
 */
export function endOfWeek(date: Date, options?: EndOfWeekOptions): Date {
  const weekStartsOn = options?.weekStartsOn ?? 0;
  return endOfWeekFns(date, { weekStartsOn });
}
