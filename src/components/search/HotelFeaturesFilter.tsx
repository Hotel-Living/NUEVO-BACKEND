
import React from "react";
import { useTranslationWithFallback } from "@/hooks/useTranslationWithFallback";
import { SquareFilter } from "./SquareFilter";
import { useRobustTranslations } from "@/hooks/useRobustTranslations";
import { FilterErrorBoundary } from "./FilterErrorBoundary";

interface HotelFeaturesFilterProps {
  activeHotelFeatures: string[];
  onChange: (value: string, isChecked: boolean) => void;
}

function HotelFeaturesFilterContent({ activeHotelFeatures, onChange }: HotelFeaturesFilterProps) {
  console.log('🚨 HotelFeaturesFilter COMPONENT RENDERED!', {
    activeHotelFeatures,
    onChangeExists: typeof onChange === 'function'
  });
  
  // Simple fallback for translations
  let title = "HOTEL FEATURES";
  try {
    const { t } = useTranslationWithFallback('filters');
    title = t("filters.hotelFeatures") || title;
  } catch (err) {
    console.warn('🔄 Using fallback title for hotel features:', err);
  }
  
  const { data: hotelFeatureOptions = [], isLoading, error } = useRobustTranslations('hotel_features');

  console.log('🏨 HotelFeaturesFilter state:', {
    activeHotelFeatures,
    optionsCount: hotelFeatureOptions.length,
    isLoading,
    hasError: !!error,
    options: hotelFeatureOptions
  });

  const handleChange = (value: string, isChecked: boolean) => {
    console.log('🏨 HotelFeaturesFilter onChange triggered:', { value, isChecked });
    try {
      onChange(value, isChecked);
    } catch (err) {
      console.error('🚨 Error in HotelFeaturesFilter onChange:', err);
    }
  };

  return (
    <SquareFilter
      title={title}
      options={hotelFeatureOptions}
      selectedOptions={activeHotelFeatures}
      onChange={handleChange}
      loading={isLoading}
    />
  );
}

export function HotelFeaturesFilter(props: HotelFeaturesFilterProps) {
  return (
    <FilterErrorBoundary filterName="Hotel Features">
      <HotelFeaturesFilterContent {...props} />
    </FilterErrorBoundary>
  );
}
