// bradio.app - Country Design Tokens
// These are the only non-neutral accent colors in the product
// Never change these values - they are core to the brand identity

export const COUNTRY_COLORS = {
  // Estonia - Baltic Blue
  estonia: {
    hex: '#0072CE',
    rgb: 'rgb(0, 114, 206)',
    name: 'Estonia',
    flag: '🇪🇪'
  },

  // Latvia - Baltic Red
  latvia: {
    hex: '#9E3039',
    rgb: 'rgb(158, 48, 57)',
    name: 'Latvia',
    flag: '🇱🇻'
  },

  // Lithuania - Baltic Gold
  lithuania: {
    hex: '#FDB913',
    rgb: 'rgb(253, 185, 19)',
    name: 'Lithuania',
    flag: '🇱🇹'
  },

  // Poland - Polish Red
  poland: {
    hex: '#DC143C',
    rgb: 'rgb(220, 20, 60)',
    name: 'Poland',
    flag: '🇵🇱'
  },

  // Ukraine - Ukrainian Blue
  ukraine: {
    hex: '#0057B7',
    rgb: 'rgb(0, 87, 183)',
    name: 'Ukraine',
    flag: '🇺🇦'
  }
} as const;

export type CountryCode = keyof typeof COUNTRY_COLORS;
export type CountryColor = typeof COUNTRY_COLORS[CountryCode];

// Helper functions
export const getCountryColor = (country: CountryCode): CountryColor => 
  COUNTRY_COLORS[country];

export const getAllCountries = (): CountryCode[] => 
  Object.keys(COUNTRY_COLORS) as CountryCode[];

export const getCountryHex = (country: CountryCode): string => 
  COUNTRY_COLORS[country].hex;

export const getCountryRgb = (country: CountryCode): string => 
  COUNTRY_COLORS[country].rgb;

// Usage examples:
// const estoniaColor = getCountryColor('estonia'); // { hex: '#0072CE', rgb: 'rgb(0, 114, 206)', ... }
// const polandHex = getCountryHex('poland'); // '#DC143C'
// const allFlags = getAllCountries().map(c => COUNTRY_COLORS[c].flag); // ['🇪🇪', '🇱🇻', '🇱🇹', '🇵🇱', '🇺🇦']
