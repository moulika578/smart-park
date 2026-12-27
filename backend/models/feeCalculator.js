export const RATES = {
  standard: 20,
  bike: 10,
  ev: 35, // includes charging surcharge
  handicap: 15,
};

export const CURRENCY = '₹';
export const MAX_HOURS = 12; // one booking can span at most 12 hours

/** Fee quoted at booking time (rounded up to full hours) */
export function estimateFee(type, hours) {
  const h = Math.max(1, Math.ceil(Number(hours) || 1));
  return h * (RATES[type] ?? RATES.standard);
}

/** Actual fee charged at check-out, from real check-in/check-out times */
export function finalFee(type, checkinAt, checkoutAt) {
  const ms = new Date(checkoutAt) - new Date(checkinAt);
  const hours = Math.max(1, Math.ceil(ms / 3_600_000));
  return hours * (RATES[type] ?? RATES.standard);
}

/** Exact parked duration in hours (decimal, 1 decimal place) */
export function durationHours(checkinAt, checkoutAt) {
  const ms = new Date(checkoutAt) - new Date(checkinAt);
  return Math.max(0, Math.round((ms / 3_600_000) * 10) / 10);
}
