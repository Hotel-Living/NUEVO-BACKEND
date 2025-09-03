import React, { useState } from "react";
import { FilterItem } from "./FilterItem";
import { useTranslationWithFallback } from "@/hooks/useTranslationWithFallback";
import { useUnifiedAffinities } from "@/hooks/useUnifiedTranslations";
import { Search } from "lucide-react";

interface SimpleAffinityFilterProps {
  activeAffinities: string[];
  onChange: (value: string, isChecked: boolean) => void;
  title: string;
}

export function SimpleAffinityFilter({ 
  activeAffinities, 
  onChange,
  title
}: SimpleAffinityFilterProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { data: affinities = [], isLoading } = useUnifiedAffinities();
  const { t } = useTranslationWithFallback('filters');

  // Filter affinities based on search query
  const filteredAffinities = affinities.filter(affinity =>
    affinity.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleContainerClick = (e: React.MouseEvent) => {
    // Allow events to bubble up for checkbox interactions
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const handleAffinitySelect = (affinityValue: string) => {
    console.log('🎭 SimpleAffinityFilter - Affinity select:', { affinityValue, activeAffinities });
    
    // Send the English theme name directly to the backend
    const isCurrentlySelected = activeAffinities.includes(affinityValue);
    console.log('🎭 Sending affinity name to onChange:', { affinityValue, willBeSelected: !isCurrentlySelected });
    onChange(affinityValue, !isCurrentlySelected);
  };

  // Get selected affinities display value
  const selectedDisplayValue = activeAffinities.length > 1 
    ? `${activeAffinities.length} selected`
    : activeAffinities.length === 1 
      ? affinities.find(a => a.value === activeAffinities[0])?.label || activeAffinities[0]
      : null;

  return (
    <FilterItem 
      title={title} 
      isOpen={isOpen} 
      onOpenChange={setIsOpen}
      selectedValue={selectedDisplayValue}
    >
      <div 
        className="bg-fuchsia-950/30 rounded-lg max-h-96 overflow-y-auto" 
        onClick={handleContainerClick}
      >
        {/* Search Input */}
        <div className="p-2 border-b border-fuchsia-800/30">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-fuchsia-300" />
            <input
              type="text"
              placeholder={t("filters.search")}
              value={searchQuery}
              onChange={handleSearchChange}
              onClick={handleSearchClick}
              className="w-full pl-8 pr-3 py-1.5 bg-fuchsia-900/30 border border-fuchsia-700/50 rounded-md text-sm text-white placeholder:text-fuchsia-300/70 focus:outline-none focus:border-fuchsia-500"
            />
          </div>
        </div>
        
        {/* Affinities List */}
        <div className="p-2 space-y-1">
          {isLoading ? (
            <div className="text-center py-4 text-fuchsia-300">{t("filters.loading")}</div>
          ) : filteredAffinities.length > 0 ? (
            filteredAffinities.map((affinity) => (
              <label
                key={affinity.value}
                className="flex items-center p-2 hover:bg-fuchsia-800/20 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={activeAffinities.includes(affinity.value)}
                  onChange={() => handleAffinitySelect(affinity.value)}
                  className="mr-2 rounded border-fuchsia-800/50 text-fuchsia-600 focus:ring-fuchsia-500/50 bg-fuchsia-950/50 h-4 w-4"
                />
                <span className="text-sm text-white">{affinity.label}</span>
              </label>
            ))
          ) : (
            <div className="text-center py-4 text-fuchsia-300">
              {searchQuery ? t("filters.noAffinitiesFound") : t("filters.noAffinitiesAvailable")}
            </div>
          )}
        </div>
      </div>
    </FilterItem>
  );
}