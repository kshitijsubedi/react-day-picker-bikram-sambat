import type { BikramSambatDate } from "./BikramSambatDate.js";
import {
  BS_END_YEAR,
  BS_START_YEAR,
  getDaysInBsMonth,
} from "./bsMonthData.js";

// Reference epoch:
const REF_BS_YEAR = 2058;
const REF_BS_MONTH = 1; // 0-indexed (Jestha)
const REF_BS_DAY = 19;
const REF_GREGORIAN = new Date(2001, 6, 1); // June 1, 2001 local

const MS_PER_DAY = 86400000;

/** Days between two Gregorian dates (positive if a is after b). */
function gregorianDaysDiff(a: Date, b: Date): number {
  const aStart = new Date(
    a.getFullYear(),
    a.getMonth(),
    a.getDate(),
  ).getTime();
  const bStart = new Date(
    b.getFullYear(),
    b.getMonth(),
    b.getDate(),
  ).getTime();
  return Math.round((aStart - bStart) / MS_PER_DAY);
}

/**
 * Days between two BS dates (positive if `to` is after `from`).
 * Walks month by month for efficiency.
 */
function bsDaysDiff(
  fromY: number,
  fromM: number,
  fromD: number,
  toY: number,
  toM: number,
  toD: number,
): number {
  if (fromY === toY && fromM === toM && fromD === toD) return 0;

  // Determine direction
  const fromVal = fromY * 10000 + fromM * 100 + fromD;
  const toVal = toY * 10000 + toM * 100 + toD;

  if (toVal < fromVal) {
    return -bsDaysDiff(toY, toM, toD, fromY, fromM, fromD);
  }

  // Going forward
  let days = 0;
  let y = fromY;
  let m = fromM;

  // Same month shortcut
  if (y === toY && m === toM) {
    return toD - fromD;
  }

  // Remaining days in the start month
  days += getDaysInBsMonth(y, m) - fromD;
  m++;
  if (m > 11) {
    m = 0;
    y++;
  }

  // Full months
  while (y < toY || (y === toY && m < toM)) {
    days += getDaysInBsMonth(y, m);
    m++;
    if (m > 11) {
      m = 0;
      y++;
    }
  }

  // Days in target month
  days += toD;

  return days;
}

/**
 * Converts a Gregorian `Date` to a Bikram Sambat date.
 *
 * @param date A Gregorian Date object
 * @returns The corresponding BS date (0-indexed month)
 */
export function toBikramSambat(date: Date): BikramSambatDate {
  const daysDiff = gregorianDaysDiff(date, REF_GREGORIAN);

  let y = REF_BS_YEAR;
  let m = REF_BS_MONTH;
  let d = REF_BS_DAY;

  if (daysDiff > 0) {
    let remaining = daysDiff;
    // Days left in the current month
    const daysLeftInMonth = getDaysInBsMonth(y, m) - d;
    if (remaining <= daysLeftInMonth) {
      d += remaining;
      return { year: y, month: m, day: d };
    }
    remaining -= daysLeftInMonth;
    // Move to start of next month
    m++;
    if (m > 11) {
      m = 0;
      y++;
    }
    // Walk full months
    while (y <= BS_END_YEAR) {
      const monthDays = getDaysInBsMonth(y, m);
      if (remaining <= monthDays) {
        d = remaining;
        return { year: y, month: m, day: d };
      }
      remaining -= monthDays;
      m++;
      if (m > 11) {
        m = 0;
        y++;
      }
    }
    // Fallback (out of range)
    return { year: BS_END_YEAR, month: 11, day: 30 };
  } else if (daysDiff < 0) {
    let remaining = -daysDiff;
    // Days before current day in current month
    if (remaining < d) {
      d -= remaining;
      return { year: y, month: m, day: d };
    }
    remaining -= d;
    // Move to previous month
    m--;
    if (m < 0) {
      m = 11;
      y--;
    }
    // Walk backwards full months
    while (y >= BS_START_YEAR) {
      const monthDays = getDaysInBsMonth(y, m);
      if (remaining < monthDays) {
        d = monthDays - remaining;
        return { year: y, month: m, day: d };
      }
      remaining -= monthDays;
      m--;
      if (m < 0) {
        m = 11;
        y--;
      }
    }
    // Fallback (out of range)
    return { year: BS_START_YEAR, month: 0, day: 1 };
  }

  return { year: y, month: m, day: d };
}

/**
 * Converts a Bikram Sambat date to a Gregorian `Date`.
 *
 * @param bsDate A BS date with 0-indexed month
 * @returns The corresponding Gregorian Date
 */
export function fromBikramSambat(bsDate: BikramSambatDate): Date {
  const days = bsDaysDiff(
    REF_BS_YEAR,
    REF_BS_MONTH,
    REF_BS_DAY,
    bsDate.year,
    bsDate.month,
    bsDate.day,
  );

  const result = new Date(
    REF_GREGORIAN.getFullYear(),
    REF_GREGORIAN.getMonth(),
    REF_GREGORIAN.getDate() + days,
  );
  return result;
}
