// Simplified shipping zone model for cost estimation.
// Real-world rates depend on the carrier API (DHL, FedEx, Maersk, etc.) -
// this gives a believable, explainable estimate for demo/MVP purposes.

const ZONES = {
  // zone: { label, baseFee (USD), perKg (USD), transitDays }
  domestic: { label: 'Domestic (India)', baseFee: 5, perKg: 0.4, transitDaysMin: 1, transitDaysMax: 4 },
  zone1: { label: 'South Asia / Middle East', baseFee: 25, perKg: 2.2, transitDaysMin: 3, transitDaysMax: 7 },
  zone2: { label: 'Europe / Africa', baseFee: 45, perKg: 3.8, transitDaysMin: 6, transitDaysMax: 12 },
  zone3: { label: 'Americas / Oceania', baseFee: 60, perKg: 4.9, transitDaysMin: 8, transitDaysMax: 16 },
};

const COUNTRY_ZONE_MAP = {
  India: 'domestic',
  UAE: 'zone1', 'United Arab Emirates': 'zone1', 'Saudi Arabia': 'zone1', Pakistan: 'zone1',
  Bangladesh: 'zone1', 'Sri Lanka': 'zone1', Nepal: 'zone1', Qatar: 'zone1', Oman: 'zone1',
  Germany: 'zone2', France: 'zone2', UK: 'zone2', 'United Kingdom': 'zone2', Italy: 'zone2',
  Spain: 'zone2', Netherlands: 'zone2', 'South Africa': 'zone2', Egypt: 'zone2', Nigeria: 'zone2',
  USA: 'zone3', 'United States': 'zone3', Canada: 'zone3', Brazil: 'zone3', Mexico: 'zone3',
  Australia: 'zone3', 'New Zealand': 'zone3', Argentina: 'zone3',
};

const MODE_MULTIPLIER = {
  sea: 1, // baseline, slow & cheap
  air: 2.6, // fast & expensive
  courier: 3.4, // door-to-door express
};

function resolveZone(country) {
  return COUNTRY_ZONE_MAP[country] || 'zone2'; // default to a mid-tier zone if unmapped
}

function calculateShipping({ destinationCountry, weightKg, mode = 'sea' }) {
  if (!destinationCountry) throw new Error('destinationCountry is required');
  if (!weightKg || weightKg <= 0) throw new Error('weightKg must be a positive number');

  const zoneKey = resolveZone(destinationCountry);
  const zone = ZONES[zoneKey];
  const multiplier = MODE_MULTIPLIER[mode] || 1;

  const rawCost = (zone.baseFee + weightKg * zone.perKg) * multiplier;
  const estimatedCostUsd = Math.round(rawCost * 100) / 100;

  return {
    destinationCountry,
    zone: zoneKey,
    zoneLabel: zone.label,
    mode,
    weightKg,
    estimatedCostUsd,
    transitDays: `${zone.transitDaysMin}-${zone.transitDaysMax} days`,
  };
}

module.exports = { calculateShipping, ZONES, COUNTRY_ZONE_MAP };
