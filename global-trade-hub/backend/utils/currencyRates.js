// Static reference rates (relative to USD = 1).
// These are illustrative fixed rates so the converter works offline without
// requiring a paid forex API key. Swap `getRates()` for a live API call
// (e.g. exchangerate.host) in production.
const RATES_TO_USD = {
  USD: 1,
  EUR: 0.92,
  INR: 83.4,
  AED: 3.67,
  GBP: 0.78,
  CNY: 7.24,
};

const SUPPORTED_CURRENCIES = Object.keys(RATES_TO_USD);

function convert(amount, from, to) {
  if (!RATES_TO_USD[from] || !RATES_TO_USD[to]) {
    throw new Error(`Unsupported currency. Supported: ${SUPPORTED_CURRENCIES.join(', ')}`);
  }
  // Convert "from" -> USD -> "to"
  const amountInUsd = amount / RATES_TO_USD[from];
  const converted = amountInUsd * RATES_TO_USD[to];
  return Math.round(converted * 10000) / 10000;
}

function getAllRates(base = 'USD') {
  if (!RATES_TO_USD[base]) {
    throw new Error(`Unsupported base currency. Supported: ${SUPPORTED_CURRENCIES.join(', ')}`);
  }
  const rates = {};
  SUPPORTED_CURRENCIES.forEach((cur) => {
    rates[cur] = convert(1, base, cur);
  });
  return rates;
}

module.exports = { convert, getAllRates, SUPPORTED_CURRENCIES };
