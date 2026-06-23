// Generates a professional export-style product description from a few inputs.
// This is a rule-based "stub" so the feature works fully offline out of the box.
// To upgrade to a real LLM: replace generateDescription() with a call to your
// provider of choice (Anthropic, OpenAI, etc.) using the same input/output shape.

const OPENERS = [
  'Sourced for global buyers, our',
  'Engineered for international trade,',
  'Backed by rigorous quality control,',
  'Trusted by importers across multiple regions,',
];

const QUALITY_PHRASES = [
  'consistent quality and reliable supply',
  'export-grade materials and strict quality checks',
  'durability suited for long-distance shipping',
  'compliance with international trade standards',
];

const CLOSERS = [
  'Available for bulk orders with flexible MOQ and competitive pricing tailored for importers.',
  'Custom packaging, private labeling, and OEM options are available on request.',
  'Backed by responsive support for documentation, certification, and logistics coordination.',
  'Ideal for wholesalers, distributors, and retailers seeking a dependable overseas supplier.',
];

function pick(arr, seed) {
  return arr[seed % arr.length];
}

function generateDescription({ productName, category = 'General', keyFeatures = '', targetMarket = '' }) {
  if (!productName) throw new Error('productName is required');

  const seed = productName.length + category.length;
  const opener = pick(OPENERS, seed);
  const quality = pick(QUALITY_PHRASES, seed + 1);
  const closer = pick(CLOSERS, seed + 2);

  const featuresLine = keyFeatures
    ? ` Key highlights include ${keyFeatures.toLowerCase()}.`
    : '';
  const marketLine = targetMarket
    ? ` Well suited for buyers in ${targetMarket}.`
    : '';

  const description =
    `${opener} ${productName} is offered as a premium ${category.toLowerCase()} product, ` +
    `manufactured with ${quality}.${featuresLine}${marketLine} ${closer}`;

  return description.replace(/\s+/g, ' ').trim();
}

module.exports = { generateDescription };
