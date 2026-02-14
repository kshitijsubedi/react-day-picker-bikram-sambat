import type { Locale } from "date-fns";

import {
  DateLib,
  type DateLibOptions,
  DayPicker as DayPickerComponent,
} from "react-day-picker";
import neNP from "./locale/ne-NP.js";
import type { DayPickerProps } from "react-day-picker";
import * as bikramSambatDateLib from "./lib/index.js";

/**
 * Render the Bikram Sambat (BS) calendar
 *
 * Defaults:
 *
 * - `locale`: `ne-NP` (Nepali)
 * - `numerals`: `deva` (Devanagari digits)
 *
 * Notes:
 *
 * - Month names are Nepali by default; they switch to English when the locale
 *   code starts with `en`.
 * - Week starts on Sunday.
 *
 * @see https://daypicker.dev/docs/localization
 */
export function DayPicker(
  props: DayPickerProps & {
    /**
     * The locale to use in the calendar.
     *
     * @default `ne-NP`
     */
    locale?: Locale;
    /**
     * The numeral system to use when formatting dates.
     *
     * - `latn`: Latin (Western Arabic)
     * - `deva`: Devanagari numerals
     *
     * @defaultValue `deva` (Devanagari numerals)
     * @see https://daypicker.dev/docs/translation#numeral-systems
     */
    numerals?: DayPickerProps["numerals"];
  },
) {
  return (
    <DayPickerComponent
      {...props}
      locale={(props.locale as Locale) ?? neNP}
      numerals={props.numerals ?? "deva"}
      dateLib={bikramSambatDateLib}
    />
  );
}

/** Returns the date library used in the calendar. */
export const getDateLib = (options?: DateLibOptions) => {
  return new DateLib(options, bikramSambatDateLib);
};

export { neNP } from "./locale/ne-NP.js";
export { enUS } from "./locale/en-US.js";
