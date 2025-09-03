
import React from "react";
import { useTranslationWithFallback } from "@/hooks/useTranslationWithFallback";
import { SquareFilter } from "./SquareFilter";
import { useRobustTranslations } from "@/hooks/useRobustTranslations";
import { FilterErrorBoundary } from "./FilterErrorBoundary";

interface RoomFeaturesFilterProps {
  activeRoomFeatures: string[];
  onChange: (value: string, isChecked: boolean) => void;
}

function RoomFeaturesFilterContent({ activeRoomFeatures, onChange }: RoomFeaturesFilterProps) {
  console.log('🚨 RoomFeaturesFilter COMPONENT RENDERED!', {
    activeRoomFeatures,
    onChangeExists: typeof onChange === 'function'
  });
  
  // Simple fallback for translations
  let title = "ROOM FEATURES";
  try {
    const { t } = useTranslationWithFallback('filters');
    title = t("filters.roomFeatures") || title;
  } catch (err) {
    console.warn('🔄 Using fallback title for room features:', err);
  }
  
  const { data: roomFeatureOptions = [], isLoading, error } = useRobustTranslations('room_features');

  console.log('🛏️ RoomFeaturesFilter state:', {
    activeRoomFeatures,
    optionsCount: roomFeatureOptions.length,
    isLoading,
    hasError: !!error,
    options: roomFeatureOptions
  });

  const handleChange = (value: string, isChecked: boolean) => {
    console.log('🛏️ RoomFeaturesFilter onChange triggered:', { value, isChecked });
    try {
      onChange(value, isChecked);
    } catch (err) {
      console.error('🚨 Error in RoomFeaturesFilter onChange:', err);
    }
  };

  return (
    <SquareFilter
      title={title}
      options={roomFeatureOptions}
      selectedOptions={activeRoomFeatures}
      onChange={handleChange}
      loading={isLoading}
    />
  );
}

export function RoomFeaturesFilter(props: RoomFeaturesFilterProps) {
  return (
    <FilterErrorBoundary filterName="Room Features">
      <RoomFeaturesFilterContent {...props} />
    </FilterErrorBoundary>
  );
}
