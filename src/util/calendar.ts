/**
 * Utility functions for calendar components.
 */

/**
 * Convert the number representing the day of the week to Monday starting the week.
 * @param {number} day The day of the week, where 0 represents Sunday as in Date.getDay().
 * @returns {number} The day of the week where 0 represents Monday.
 */
function convertWeekdayMondayStart (day: number): number {
  return (day + 6) % 7
}

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

const weekdays = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

export { convertWeekdayMondayStart, months, weekdays }
