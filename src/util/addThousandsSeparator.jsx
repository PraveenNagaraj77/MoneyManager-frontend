// src/utils/addThousandsSeparator.js

/**
 * Formats a number with thousands separators, and optionally controls locale and decimal places.
 *
 * @param {number|string} value - The number to format.
 * @param {Object} options - Formatting options.
 * @param {string} [options.locale='en-IN'] - Locale string (e.g., 'en-US', 'en-IN', 'de-DE').
 * @param {number} [options.minimumFractionDigits=0] - Minimum number of decimal digits to show.
 * @param {number} [options.maximumFractionDigits=2] - Maximum number of decimal digits to show.
 * @returns {string} The formatted number string, or original input if not a valid number.
 *
 * @example
 * addThousandsSeparator(1234567.89); // "12,34,567.89"
 * addThousandsSeparator(1234567.89, { locale: 'en-US' }); // "1,234,567.89"
 * addThousandsSeparator('9876543.21', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); // "98,76,543.21"
 */

const addThousandsSeparator = (
  value,
  {
    locale = 'en-IN',
    minimumFractionDigits = 0,
    maximumFractionDigits = 2,
  } = {}
) => {
  const number = typeof value === 'string' ? parseFloat(value) : value;

  if (isNaN(number)) return value;

  return number.toLocaleString(locale, {
    minimumFractionDigits,
    maximumFractionDigits,
  });
};

export default addThousandsSeparator;
