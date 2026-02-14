/** Represents a date in the Bikram Sambat calendar. */
export interface BikramSambatDate {
  /** BS year (e.g., 2081) */
  year: number;
  /** 0-indexed month (0 = Baisakh, 11 = Chaitra) */
  month: number;
  /** 1-indexed day of the month (1-32) */
  day: number;
}
