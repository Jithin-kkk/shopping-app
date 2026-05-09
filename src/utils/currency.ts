/**
 * Converts a base USD price to INR and formats it with a premium retail look.
 * Example: $120 * 83 = 9960 -> rounded to ₹9,999
 */
export const formatPrice = (usdPrice: number): string => {
  const exchangeRate = 83;
  let inrPrice = usdPrice * exchangeRate;

  // Apply retail rounding logic (e.g., end in 99 or 999 for luxury feel)
  if (inrPrice > 1000) {
    inrPrice = Math.ceil(inrPrice / 100) * 100 - 1; // Rounds up to nearest hundred, minus 1 (e.g., 9960 -> 10000 - 1 = 9999)
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(inrPrice);
};
