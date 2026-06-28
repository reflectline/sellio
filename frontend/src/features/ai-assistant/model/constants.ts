export const PRICE_BASES = {
  auto: {
    min: 1000000,
    max: 15000000,
    avg: 1200000,
    unit: "rub"
  },
  real_estate: {
    min: 5000000,
    max: 300000000,
    avg: 15000000,
    unit: "rub per object"
  },
  electronics: {
    min: 5000,
    max: 500000,
    avg: 70000,
    unit: "rub"
  }
} as const