const { generateDescription } = require('../utils/aiDescriptionGenerator');
const { convert, getAllRates, SUPPORTED_CURRENCIES } = require('../utils/currencyRates');
const { calculateShipping } = require('../utils/shippingRates');

// @desc    Generate a professional export product description
// @route   POST /api/tools/ai-description
const aiDescription = (req, res) => {
  try {
    const { productName, category, keyFeatures, targetMarket } = req.body;
    const description = generateDescription({ productName, category, keyFeatures, targetMarket });
    res.json({ description });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Convert an amount between supported currencies
// @route   GET /api/tools/currency?amount=100&from=USD&to=INR
const currencyConvert = (req, res) => {
  try {
    const amount = Number(req.query.amount);
    const { from, to } = req.query;
    if (!amount || !from || !to) {
      return res.status(400).json({ message: 'amount, from and to query params are required' });
    }
    const result = convert(amount, from.toUpperCase(), to.toUpperCase());
    res.json({ amount, from, to, result, supportedCurrencies: SUPPORTED_CURRENCIES });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Get full rate table for a base currency
// @route   GET /api/tools/currency/rates?base=USD
const currencyRates = (req, res) => {
  try {
    const base = (req.query.base || 'USD').toUpperCase();
    const rates = getAllRates(base);
    res.json({ base, rates });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc    Estimate shipping cost
// @route   POST /api/tools/shipping
const shippingEstimate = (req, res) => {
  try {
    const { destinationCountry, weightKg, mode } = req.body;
    const result = calculateShipping({ destinationCountry, weightKg: Number(weightKg), mode });
    res.json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { aiDescription, currencyConvert, currencyRates, shippingEstimate };
