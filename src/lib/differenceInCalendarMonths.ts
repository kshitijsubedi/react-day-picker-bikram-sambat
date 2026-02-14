import { toBikramSambat } from "../utils/dateConversion.js";

/**
 * Returns the number of BS calendar months between two dates.
 *
 * @param dateLeft The later date
 * @param dateRight The earlier date
 * @returns The number of calendar months between the dates
 */
export function differenceInCalendarMonths(
  dateLeft: Date,
  dateRight: Date,
): number {
  const bsLeft = toBikramSambat(dateLeft);
  const bsRight = toBikramSambat(dateRight);
  return (
    (bsLeft.year - bsRight.year) * 12 + (bsLeft.month - bsRight.month)
  );
}
