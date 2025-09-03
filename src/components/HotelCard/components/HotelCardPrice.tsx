
import React from "react";
import { formatCurrency } from "@/utils/dynamicPricing";
import { parseRatesData, calculateLowestMonthlyRatePerPerson } from "../utils/ratesParser";
import { useTranslatedPricing } from "@/hooks/useTranslatedSystem";
import { formatHotelPrice, calculateMonthlyFromPackages } from "@/utils/hotelPricing";
import { useMonthlyPriceFromPackages } from "@/hooks/useMonthlyPriceFromPackages";

interface HotelCardPriceProps {
  rates?: Record<string, number>;
  pricePerMonth?: number;
  currency: string;
  hotelId?: string;
}

export const HotelCardPrice: React.FC<HotelCardPriceProps> = ({
  rates,
  pricePerMonth,
  currency = "USD",
  hotelId
}) => {
  const { formatPrice, priceOnRequest } = useTranslatedPricing();
  
  // Get monthly price calculated from actual packages
  const { formattedPrice: packageBasedPrice, hasPackages } = useMonthlyPriceFromPackages(
    hotelId || '', 
    "USD" // Use USD as currency for packages
  );
  // Helper function to display rates using sacred pricing policy
  const displayRates = () => {
    // Priority 1: Use package-based calculation if available
    if (hasPackages && packageBasedPrice !== "Price on request") {
      return packageBasedPrice;
    }
    
    if (!rates) {
      // If no rates defined, use the old pricePerMonth with "from" prefix
      return pricePerMonth ? `From ${formatPrice(pricePerMonth, currency)} per month` : priceOnRequest();
    }

    // Use hotel-defined pricing calculation for lowest monthly per person rate
    const lowestMonthlyRatePerPerson = calculateLowestMonthlyRatePerPerson(rates);
    
    if (lowestMonthlyRatePerPerson !== null) {
      return `From ${formatHotelPrice(lowestMonthlyRatePerPerson, currency)} per month`;
    }

    // Fallback to old pricing logic if no double room rates found
    const parsedRates = parseRatesData(rates);
    const stayLengths = ["22", "29"]; // Only use longer stays, avoid 8-day packages
    const availableRates = stayLengths.filter(length => parsedRates[length]);
    
    if (availableRates.length === 0) {
      // If no rates defined in the new format, use the old pricePerMonth with "from" prefix
      return pricePerMonth ? `From ${formatPrice(pricePerMonth, currency)} per month` : priceOnRequest();
    }
    
    // Use the lowest available longer-stay rate
    const lowestStayLength = availableRates.sort((a, b) => Number(a) - Number(b))[0];
    const lowestRate = parsedRates[lowestStayLength];
    
    return `From ${formatCurrency(lowestRate, currency)} per month`;
  };

  const formatPriceDisplay = () => {
    const fullPrice = displayRates();
    
    if (fullPrice === "Price on request" || fullPrice.includes("Price on request")) {
      return {
        price: "Price on request",
        suffix: ""
      };
    }
    
    // Split the price from "per month" to avoid duplication
    const parts = fullPrice.split(' per month');
    return {
      price: parts[0], // e.g., "From €1,320.00"
      suffix: parts.length > 1 ? "per month" : "" // Only show if present in original
    };
  };

  const { price, suffix } = formatPriceDisplay();

  return (
    <div className="text-center text-white">
      <div className="text-lg font-bold">
        {price}
      </div>
      {suffix && (
        <div className="text-sm text-white/90 mt-1">
          {suffix}
        </div>
      )}
    </div>
  );
};
