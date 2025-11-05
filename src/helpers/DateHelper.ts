import { daysInMonth, daysInYear } from "../constants/date.ts";

/**
 * @class DateHelper
 * @summary Utility class for date and time interval conversions.
 */
export class DateHelper {
    /**
     * Converts a time interval array to total days.
     * 
     * @param interval - Array of three strings: [years, months, days].
     * @returns Total number of days in the interval.
     * 
     * @example
     * intervalToDays(["1", "6", "20"]) // Returns total days for 1 year, 6 months, 20 days
     */
    public static intervalToDays(interval: string[]): number {
        const [years, months, days] = interval.map((value: string) => Number(value));
        
        return days +
            Math.trunc(years * daysInYear) +
            Math.trunc(months * daysInMonth);
    }
}