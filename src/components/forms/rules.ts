/** Input rules for the quote form. Patterns must match the whole value. */

/** Arabic keyboards type ٠-٩ (or ۰-۹); these become 0-9 instead of being dropped. */
const toWesternDigits = (value: string) =>
  value
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0));

const removeDigits = (value: string) => value.replace(/\p{Nd}/gu, "");

/** Letters of any language, so Arabic and accented names are accepted. */
const hasLetters = String.raw`.*\p{L}.*`;

export const personName = {
  clean: removeDigits,
  pattern: hasLetters,
  errorMessage: "Enter a name using letters.",
};

export const placeName = {
  clean: removeDigits,
  pattern: hasLetters,
  errorMessage: "Enter a country name using letters.",
};

/** `type="email"` alone accepts addresses without a domain ending, like "a@b". */
export const email = {
  pattern: String.raw`[^@\s]+@[^@\s]+\.[^@\s.]{2,}`,
  errorMessage: "Enter a full email address, like name@company.com.",
};

/** International number: + or 00, then 8 to 15 digits. */
export const phone = {
  clean: (value: string) =>
    toWesternDigits(value).replace(/[^\d+\s().\-]/g, ""),
  pattern: String.raw`\s*(\+|00)([\s\(\).\-]*\d){8,15}\s*`,
  maxLength: 30,
  errorMessage: "Enter the number with its country code, like +971 56 123 4567.",
};

export const quantity = {
  inputMode: "numeric" as const,
  clean: (value: string) => toWesternDigits(value).replace(/\D/g, ""),
  pattern: String.raw`0*[1-9]\d*`,
  maxLength: 6,
  errorMessage: "Enter a quantity of 1 or more.",
};
