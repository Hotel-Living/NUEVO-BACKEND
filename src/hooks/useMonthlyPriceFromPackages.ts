import { useState, useEffect } from 'react';
import { useRealTimeAvailability } from './useRealTimeAvailability';
import { calculateMonthlyPriceFromPackages, formatMonthlyPriceFromPackages } from '@/utils/calculateMonthlyPriceFromPackages';

/**
 * Hook to calculate and format monthly price from available packages
 */
export function useMonthlyPriceFromPackages(hotelId: string, currency: string = "USD") {
  const { packages, isLoading } = useRealTimeAvailability({ hotelId });
  const [monthlyPrice, setMonthlyPrice] = useState<number | null>(null);

  useEffect(() => {
    console.log(`📊 Processing packages for hotel ${hotelId}:`, packages?.length || 0, 'packages');
    if (packages && packages.length > 0) {
      const calculatedPrice = calculateMonthlyPriceFromPackages(packages);
      console.log(`📊 Final calculated monthly price: ${calculatedPrice}`);
      setMonthlyPrice(calculatedPrice);
    } else {
      setMonthlyPrice(null);
    }
  }, [packages, hotelId]);

  return {
    monthlyPrice,
    formattedPrice: formatMonthlyPriceFromPackages(monthlyPrice, currency),
    isLoading,
    hasPackages: packages && packages.length > 0
  };
}