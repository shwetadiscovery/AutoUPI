export const getCountryInsights = (code) => {
  const data = {
    US: { name: 'United States', flag: '🇺🇸', currency: 'USD', fxRate: 83.42, fee: 75, taxPct: 0.1, estTime: '1-2 business hours', note: 'Estimated demo rates & regulatory fee breakdown.' },
    GB: { name: 'United Kingdom', flag: '🇬🇧', currency: 'GBP', fxRate: 108.50, fee: 50, taxPct: 0.1, estTime: '1-2 business hours', note: 'Estimated demo rates & regulatory fee breakdown.' },
    SG: { name: 'Singapore', flag: '🇸🇬', currency: 'SGD', fxRate: 61.65, fee: 40, taxPct: 0.1, estTime: '1-2 business hours', note: 'Estimated demo rates & regulatory fee breakdown.' },
    AE: { name: 'UAE', flag: '🇦🇪', currency: 'AED', fxRate: 22.70, fee: 60, taxPct: 0.1, estTime: '2-4 business hours', note: 'Estimated demo rates & regulatory fee breakdown.' },
    CA: { name: 'Canada', flag: '🇨🇦', currency: 'CAD', fxRate: 61.20, fee: 65, taxPct: 0.1, estTime: '1-3 business hours', note: 'Estimated demo rates & regulatory fee breakdown.' },
    AU: { name: 'Australia', flag: '🇦🇺', currency: 'AUD', fxRate: 54.80, fee: 60, taxPct: 0.1, estTime: '1-3 business hours', note: 'Estimated demo rates & regulatory fee breakdown.' }
  };

  const country = data[code ? code.toUpperCase() : 'US'] || data['US'];
  return {
    ...country,
    isMockData: true,
    timestamp: new Date().toISOString()
  };
};

export const getAllCountries = () => Object.values({
  US: { name: 'United States', code: 'US', flag: '🇺🇸', currency: 'USD' },
  GB: { name: 'United Kingdom', code: 'GB', flag: '🇬🇧', currency: 'GBP' },
  SG: { name: 'Singapore', code: 'SG', flag: '🇸🇬', currency: 'SGD' },
  AE: { name: 'UAE', code: 'AE', flag: '🇦🇪', currency: 'AED' },
  CA: { name: 'Canada', code: 'CA', flag: '🇨🇦', currency: 'CAD' },
  AU: { name: 'Australia', code: 'AU', flag: '🇦🇺', currency: 'AUD' }
});
