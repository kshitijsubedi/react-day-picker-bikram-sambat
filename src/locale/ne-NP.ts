import { format } from "date-fns";
import { enUS as dateFnsEnUS } from "date-fns/locale";

import type {
  DateLib,
  DateLibOptions,
  DayPickerLocale,
} from "react-day-picker";
import type { Modifiers } from "react-day-picker";

/** Nepali (Nepal) locale with DayPicker-specific translations. */
export const neNP: DayPickerLocale = {
  code: "ne-NP",
  formatDistance: dateFnsEnUS.formatDistance,
  formatRelative: dateFnsEnUS.formatRelative,
  formatLong: dateFnsEnUS.formatLong,
  localize: dateFnsEnUS.localize,
  match: dateFnsEnUS.match,
  options: {
    weekStartsOn: 0,
    firstWeekContainsDate: 1,
  },
  labels: {
    labelDayButton: (
      date: Date,
      modifiers: Modifiers,
      options?: DateLibOptions,
      dateLib?: DateLib,
    ) => {
      let formatDate: (d: Date, pattern: string) => string;
      if (dateLib && typeof dateLib.format === "function") {
        formatDate = dateLib.format.bind(dateLib);
      } else {
        formatDate = (d, pattern) =>
          format(d, pattern, { locale: dateFnsEnUS, ...options });
      }
      let label = formatDate(date, "PPPP");
      if (modifiers.today) label = `आज, ${label}`;
      if (modifiers.selected) label = `${label}, चयन गरिएको`;
      return label;
    },
    labelMonthDropdown: "महिना छान्नुहोस्",
    labelNext: "अर्को महिनामा जानुहोस्",
    labelPrevious: "अघिल्लो महिनामा जानुहोस्",
    labelWeekNumber: (weekNumber: number) => `हप्ता ${weekNumber}`,
    labelYearDropdown: "वर्ष छान्नुहोस्",
    labelGrid: (date: Date, opts?: DateLibOptions, dateLib?: DateLib) => {
      let formatDate: (d: Date, pattern: string) => string;
      if (dateLib && typeof dateLib.format === "function") {
        formatDate = dateLib.format.bind(dateLib);
      } else {
        formatDate = (d, pattern) =>
          format(d, pattern, { locale: dateFnsEnUS, ...opts });
      }
      return formatDate(date, "LLLL yyyy");
    },
    labelGridcell: (
      date: Date,
      modifiers?: Modifiers,
      opts?: DateLibOptions,
      dateLib?: DateLib,
    ) => {
      let formatDate: (d: Date, pattern: string) => string;
      if (dateLib && typeof dateLib.format === "function") {
        formatDate = dateLib.format.bind(dateLib);
      } else {
        formatDate = (d, pattern) =>
          format(d, pattern, { locale: dateFnsEnUS, ...opts });
      }
      let label = formatDate(date, "PPPP");
      if (modifiers?.today) {
        label = `आज, ${label}`;
      }
      return label;
    },
    labelNav: "नेभिगेसन पट्टी",
    labelWeekNumberHeader: "हप्ता नम्बर",
    labelWeekday: (date: Date, opts?: DateLibOptions, dateLib?: DateLib) => {
      let formatDate: (d: Date, pattern: string) => string;
      if (dateLib && typeof dateLib.format === "function") {
        formatDate = dateLib.format.bind(dateLib);
      } else {
        formatDate = (d, pattern) =>
          format(d, pattern, { locale: dateFnsEnUS, ...opts });
      }
      return formatDate(date, "cccc");
    },
  },
};

export default neNP;
