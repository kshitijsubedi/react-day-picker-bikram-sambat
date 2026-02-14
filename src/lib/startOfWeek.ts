import {
  type StartOfWeekOptions,
  startOfWeek as startOfWeekFns,
} from "date-fns";

/**
 * Returns the start of the week for the given date.
 *
 * @param date The Gregorian date
 * @param options Options (weekStartsOn defaults to 0 = Sunday for Nepal)
 * @returns The start of the week
 */
export function startOfWeek(date: Date, options?: StartOfWeekOptions): Date {
  const weekStartsOn = options?.weekStartsOn ?? 0;
  return startOfWeekFns(date, { weekStartsOn });
}
