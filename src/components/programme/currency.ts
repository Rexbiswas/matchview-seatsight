export type CurrencyCode =
  | "EUR"
  | "INR"
  | "USD"
  | "GBP"
  | "AED"
  | "AUD"
  | "CAD"
  | "JPY";

export interface CurrencyOption {
  code: CurrencyCode;
  symbol: string;
  country: string;
  /** Approximate conversion multiplier from 1 EUR (display preview). */
  rateFromEur: number;
}

export const CURRENCY_OPTIONS: readonly CurrencyOption[] = [
  { code: "EUR", symbol: "€", country: "Europe", rateFromEur: 1 },
  { code: "INR", symbol: "₹", country: "India", rateFromEur: 91.5 },
  { code: "USD", symbol: "$", country: "United States", rateFromEur: 1.08 },
  { code: "GBP", symbol: "£", country: "United Kingdom", rateFromEur: 0.85 },
  { code: "AED", symbol: "AED ", country: "UAE", rateFromEur: 3.97 },
  { code: "AUD", symbol: "A$", country: "Australia", rateFromEur: 1.66 },
  { code: "CAD", symbol: "C$", country: "Canada", rateFromEur: 1.51 },
  { code: "JPY", symbol: "¥", country: "Japan", rateFromEur: 164 },
];

export function getCurrencyOption(code: CurrencyCode): CurrencyOption {
  return (
    CURRENCY_OPTIONS.find((opt) => opt.code === code) ?? CURRENCY_OPTIONS[0]
  );
}

export function convertPriceFromEur(
  amountEur: number,
  code: CurrencyCode
): number {
  const option = getCurrencyOption(code);
  return Math.round(amountEur * option.rateFromEur);
}

export function formatConvertedPrice(
  amountEur: number,
  code: CurrencyCode
): string {
  const option = getCurrencyOption(code);
  const converted = convertPriceFromEur(amountEur, code);
  return `${option.symbol}${converted.toLocaleString("en-US")}`;
}
