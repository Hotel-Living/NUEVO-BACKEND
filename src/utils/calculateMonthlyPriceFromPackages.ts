import { AvailabilityPackage } from '@/types/availability-package';

/**
 * Calculates the monthly price (29-day equivalent) from available packages
 * following the specific business logic requirements:
 * 
 * 1. If a 29-day package exists, use its actual double room price
 * 2. If no 29-day package exists, find the longest available package below 29 days
 * 3. Calculate: (package_price / package_days) * 29
 * 
 * @param packages - Array of availability packages
 * @returns The calculated monthly price in the same currency as packages, or null if no packages available
 */
export function calculateMonthlyPriceFromPackages(packages: AvailabilityPackage[]): number | null {
  if (!packages || packages.length === 0) {
    console.log('📊 No packages available for monthly price calculation');
    return null;
  }

  // Filter for valid packages with positive prices
  const validPackages = packages.filter(pkg => 
    pkg.current_price_usd > 0 && 
    pkg.duration_days > 0
  );

  console.log(`📊 Valid packages for calculation:`, validPackages.map(pkg => ({
    duration: pkg.duration_days,
    price: pkg.current_price_usd,
    dates: `${pkg.start_date} to ${pkg.end_date}`
  })));

  if (validPackages.length === 0) {
    console.log('📊 No valid packages found (all have zero price or duration)');
    return null;
  }

  // Look for a 29-day package first
  const exactPackage = validPackages.find(pkg => pkg.duration_days === 29);
  if (exactPackage) {
    console.log(`📊 Found exact 29-day package: ${exactPackage.current_price_usd}`);
    return exactPackage.current_price_usd;
  }

  // Find the longest available package below 29 days
  const packagesBelowMonth = validPackages.filter(pkg => pkg.duration_days < 29);
  if (packagesBelowMonth.length === 0) {
    // If no packages below 29 days, use the shortest available package
    const shortestPackage = validPackages.reduce((shortest, current) => 
      current.duration_days < shortest.duration_days ? current : shortest
    );
    const dailyRate = shortestPackage.current_price_usd / shortestPackage.duration_days;
    const calculatedPrice = Math.round(dailyRate * 29);
    console.log(`📊 Using shortest package (${shortestPackage.duration_days} days, ${shortestPackage.current_price_usd}): ${shortestPackage.current_price_usd} ÷ ${shortestPackage.duration_days} × 29 = ${calculatedPrice}`);
    return calculatedPrice;
  }

  // Use the longest package below 29 days - THIS IS THE CRITICAL LOGIC
  const longestBelowMonth = packagesBelowMonth.reduce((longest, current) => 
    current.duration_days > longest.duration_days ? current : longest
  );

  // Calculate: (package_price / package_days) * 29
  const dailyRate = longestBelowMonth.current_price_usd / longestBelowMonth.duration_days;
  const calculatedMonthlyPrice = Math.round(dailyRate * 29);

  console.log(`📊 MONTHLY PRICE CALCULATION: Using longest package below 29 days`);
  console.log(`📊 Selected: ${longestBelowMonth.duration_days} days at ${longestBelowMonth.current_price_usd}`);
  console.log(`📊 Calculation: ${longestBelowMonth.current_price_usd} ÷ ${longestBelowMonth.duration_days} × 29 = ${calculatedMonthlyPrice}`);
  console.log(`📊 Daily rate: ${dailyRate.toFixed(2)}`);

  return calculatedMonthlyPrice;
}

/**
 * Format the monthly price with "from" prefix and currency
 * @param price - Price in the package currency or null
 * @param currency - Currency code (default: "USD", but EUR expected from packages)
 * @returns Formatted price string
 */
export function formatMonthlyPriceFromPackages(price: number | null, currency: string = "USD"): string {
  if (!price || price <= 0) {
    return "Price on request";
  }

  // Use the price as-is for USD display
  const displayPrice = price;

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0
  });

  const formattedPrice = `From ${formatter.format(displayPrice)} per month`;
  console.log(`📊 Formatted price: ${price} → ${formattedPrice}`);
  return formattedPrice;
}