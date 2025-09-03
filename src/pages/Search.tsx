
console.log('🌟 SEARCH.TSX FILE LOADED - TOP LEVEL');
import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SecondFilterSidebar } from "@/components/search/SecondFilterSidebar";
import { SearchResults } from "@/components/search/SearchResults";
import { Starfield } from "@/components/Starfield";
import { useHotels } from "@/hooks/useHotels";
import { FilterState } from "@/components/filters/FilterTypes";
import { createDefaultFilters } from "@/utils/filterUtils";
import { PageTransitionBar } from "@/components/layout/PageTransitionBar";
import { ConnectionIndicator } from "@/components/ui/connection-indicator";
import { useSmartContentLoading } from "@/hooks/useSmartContentLoading";
import { Filter, X } from "lucide-react";

console.log('🌟 SEARCH FUNCTION DEFINITION REACHED');

export default function Search() {
  console.log('🚀 SEARCH COMPONENT FUNCTION CALLED - STARTING EXECUTION');
  
  const [activeFilters, setActiveFilters] = useState<FilterState>(createDefaultFilters());
  const [filtersInitialized, setFiltersInitialized] = useState(false);
  const [isFiltersOpen, setIsFiltersOpen] = useState(true); // Default to open so filters are visible
  const [isMobile, setIsMobile] = useState(false);
  
  // Simple mobile detection
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  console.log('🎯 Search component initial state:', {
    activeFilters,
    filtersInitialized
  });
  
  // Smart content loading
  const { prefetchLikelyRoutes } = useSmartContentLoading();
  
  // Prefetch likely next routes
  useEffect(() => {
    prefetchLikelyRoutes('/search');
  }, [prefetchLikelyRoutes]);
  
  
  console.log('🔥 About to call useHotels hook');
  const {
    hotels,
    loading,
    error,
    updateFilters
  } = useHotels({
    initialFilters: filtersInitialized ? activeFilters : createDefaultFilters()
  });
  
  console.log('✅ useHotels hook completed, current state:', {
    hotelsCount: hotels?.length || 0,
    loading,
    error: error?.message,
    filtersInitialized
  });
  
  // Parse URL parameters on component mount
  useEffect(() => {
    console.log('🔍 SEARCH PAGE: Parsing URL parameters');
    console.log('🌐 Current URL:', window.location.href);
    
    const urlParams = new URLSearchParams(window.location.search);
    const urlFilters: Partial<FilterState> = {};
    
    // SECURITY FIX: Ignore any lovable token parameters and other system tokens
    const validParamKeys = ['country', 'month', 'theme', 'price', 'priceRange', 'location', 'propertyType', 'activities', 'search', 'q', 'city', 'stars', 'style', 'atmosphere', 'features', 'meals', 'stay'];
    const cleanParams = new URLSearchParams();
    
    // Only copy valid parameters, ignore tokens and system parameters
    for (const [key, value] of urlParams.entries()) {
      if (validParamKeys.includes(key) && !key.includes('token') && !key.includes('_lovable') && !key.includes('__')) {
        cleanParams.set(key, value);
      }
    }
    
    // Extract filters from clean URL parameters only
    const country = cleanParams.get('country');
    const month = cleanParams.get('month');
    const theme = cleanParams.get('theme');
    const price = cleanParams.get('price');
    const priceRange = cleanParams.get('priceRange'); // Alternative price parameter
    const location = cleanParams.get('location');
    const propertyType = cleanParams.get('propertyType');
    const activities = cleanParams.get('activities');
    const searchTerm = cleanParams.get('search') || cleanParams.get('q');
    
    console.log('📥 URL Parameters found:');
    console.log(`   - country: ${country}`);
    console.log(`   - month: ${month}`);
    console.log(`   - theme: ${theme}`);
    console.log(`   - price: ${price}`);
    console.log(`   - priceRange: ${priceRange}`);
    console.log(`   - location: ${location}`);
    console.log(`   - propertyType: ${propertyType}`);
    console.log(`   - activities: ${activities}`);
    console.log(`   - searchTerm: ${searchTerm}`);
    
    // Apply filters only if they have actual values and are not system tokens
    if (country && country.trim() !== '' && country !== 'null' && !country.includes('__lovable') && !country.includes('token')) {
      try {
        urlFilters.country = decodeURIComponent(country);
        console.log(`✅ Country filter applied: ${urlFilters.country}`);
      } catch (e) {
        console.warn('⚠️ Failed to decode country parameter:', country);
      }
    }
    
    if (month && month.trim() !== '' && month !== 'null' && !month.includes('__lovable') && !month.includes('token')) {
      try {
        urlFilters.month = decodeURIComponent(month);
        console.log(`✅ Month filter applied: ${urlFilters.month}`);
      } catch (e) {
        console.warn('⚠️ Failed to decode month parameter:', month);
      }
    }
    
    // THEME FILTER HANDLING - Convert theme name from URL to proper Theme object
    if (theme && theme.trim() !== '' && theme !== 'null' && !theme.includes('__lovable') && !theme.includes('token')) {
      try {
        const decodedTheme = decodeURIComponent(theme);
        // Create a proper Theme array that matches the expected format
        urlFilters.theme = [{ 
          id: decodedTheme, 
          name: decodedTheme, 
          level: 1 as const,
          category: 'AFFINITY' as const
        }];
        urlFilters.affinities = [decodedTheme]; // Also set affinities for consistency
        console.log(`✅ Theme filter applied: ${urlFilters.theme[0].name}`);
      } catch (e) {
        console.warn('⚠️ Failed to decode theme parameter:', theme);
      }
    }
    
    if (location && location.trim() !== '' && location !== 'null') {
      urlFilters.location = decodeURIComponent(location);
      console.log(`✅ Location filter applied: ${urlFilters.location}`);
    }
    
    if (propertyType && propertyType.trim() !== '' && propertyType !== 'null') {
      urlFilters.propertyType = decodeURIComponent(propertyType);
      console.log(`✅ Property type filter applied: ${urlFilters.propertyType}`);
    }
    
    if (searchTerm && searchTerm.trim() !== '' && searchTerm !== 'null') {
      urlFilters.searchTerm = decodeURIComponent(searchTerm);
      console.log(`✅ Search term filter applied: ${urlFilters.searchTerm}`);
    }
    
    if (activities && activities.trim() !== '' && activities !== 'null') {
      urlFilters.activities = decodeURIComponent(activities).split(',').map(a => a.trim()).filter(a => a.length > 0);
      console.log(`✅ Activities filter applied: ${urlFilters.activities}`);
    }
    
    // Handle price parameter with proper validation - STANDARDIZED APPROACH
    const priceParam = price || priceRange;
    if (priceParam && priceParam.trim() !== '' && priceParam !== 'null' && !isNaN(Number(priceParam))) {
      const priceNum = parseInt(priceParam);
      
      // Standardized price range handling matching FilterSectionWrapper
      if (priceNum > 0) {
        let minPrice = 0;
        let maxPrice = priceNum;
        
        // Standard price range categories
        if (priceNum === 1000) {
          minPrice = 0;
          maxPrice = 1000;
        } else if (priceNum === 1500) {
          minPrice = 1000;
          maxPrice = 1500;
        } else if (priceNum === 2000) {
          minPrice = 1500;
          maxPrice = 2000;
        } else if (priceNum === 3000) {
          minPrice = 2000;
          maxPrice = 999999;
        } else {
          // For custom price values, use as max price
          maxPrice = priceNum;
        }
        
        urlFilters.minPrice = minPrice;
        urlFilters.maxPrice = maxPrice;
        urlFilters.priceRange = priceNum;
        console.log(`✅ Standardized price range filter applied: ${minPrice} - ${maxPrice === 999999 ? 'unlimited' : maxPrice}`);
      }
    }
    
    // Always set filters and mark as initialized
    const initialFilters = { ...createDefaultFilters(), ...urlFilters };
    console.log("🎯 Final filters being set:", initialFilters);
    
    setActiveFilters(initialFilters);
    updateFilters(initialFilters);
    setFiltersInitialized(true);
    
    console.log(Object.keys(urlFilters).length > 0 ? "🔗 URL filters applied successfully" : "⚠️ No URL filters found - using defaults");
  }, []); // Empty dependency array to run only once on mount

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    console.log('🎯 SEARCH PAGE - handleFilterChange called:', { key, value, type: typeof value });
    
    let newFilters = {
      ...activeFilters,
      [key]: value
    };
    
    // Log specifically for hotel and room features  
    if (key === 'hotelFeatures' || key === 'roomFeatures') {
      console.log(`🏨🛏️ SEARCH PAGE - ${key} filter change detected:`, {
        key,
        value,
        currentFilters: activeFilters[key],
        newValue: newFilters[key]
      });
    }
    
    // STANDARDIZED PRICE RANGE HANDLING - Consistent with Index page
    if (key === 'priceRange') {
      if (typeof value === 'number' && value > 0) {
        let minPrice = 0;
        let maxPrice = value;
        
        // Standard price range categories matching FilterSectionWrapper
        if (value === 1000) {
          minPrice = 0;
          maxPrice = 1000;
        } else if (value === 1500) {
          minPrice = 1000;
          maxPrice = 1500;
        } else if (value === 2000) {
          minPrice = 1500;
          maxPrice = 2000;
        } else if (value === 3000) {
          minPrice = 2000;
          maxPrice = 999999;
        } else {
          // For custom price values, use as max price
          maxPrice = value;
        }
        
        newFilters.minPrice = minPrice;
        newFilters.maxPrice = maxPrice;
        
        console.log(`💰 Standardized price range selected on Search page: ${minPrice} - ${maxPrice === 999999 ? 'unlimited' : maxPrice}`);
      } else if (value === null) {
        // Clear all price-related filters when deselected
        newFilters.minPrice = undefined;
        newFilters.maxPrice = undefined;
        newFilters.priceRange = null;
        
        console.log(`💰 Price range deselected - clearing all price filters`);
      }
    }
    
    console.log('🎯 SEARCH PAGE - About to set new filters:', newFilters);
    setActiveFilters(newFilters);
    console.log('🚀 SEARCH PAGE - About to call updateFilters with:', newFilters);
    updateFilters(newFilters);
  };

  const handleArrayFilterChange = (key: keyof FilterState, value: string, isSelected: boolean) => {
    console.log('🎯 SEARCH PAGE - handleArrayFilterChange called:', { key, value, isSelected });
    
    const currentArray = activeFilters[key] as string[] || [];
    let newArray: string[];
    
    if (isSelected) {
      newArray = [...currentArray, value];
    } else {
      newArray = currentArray.filter(item => item !== value);
    }
    
    // Log specifically for hotel and room features  
    if (key === 'hotelFeatures' || key === 'roomFeatures') {
      console.log(`🏨🛏️ SEARCH PAGE - ${key} array change:`, {
        key,
        value,
        isSelected,
        currentArray,
        newArray
      });
    }
    
    const newFilters = {
      ...activeFilters,
      [key]: newArray
    };
    
    console.log('🎯 SEARCH PAGE - About to set new array filters:', newFilters);
    setActiveFilters(newFilters);
    console.log('🚀 SEARCH PAGE - About to call updateFilters with array filters:', newFilters);
    updateFilters(newFilters);
  };

  const onResetAllFilters = () => {
    const defaultFilters = createDefaultFilters();
    setActiveFilters(defaultFilters);
    updateFilters(defaultFilters);
  };

  return (
    <div className="min-h-screen flex flex-col animate-fade-in">
      <PageTransitionBar />
      <Starfield />
      <Navbar />
      
      <main className="flex-1 pt-16 animate-fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
        <div className="container mx-auto px-0 py-0">
          {/* Mobile Filter Toggle Button - Only visible on mobile */}
          {isMobile && (
            <div className="fixed top-20 left-4 z-50">
              <button
                onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                className="bg-fuchsia-600 hover:bg-fuchsia-700 text-white p-2 rounded-lg shadow-lg transition-colors"
                aria-label="Toggle Filters"
              >
                {isFiltersOpen ? <X className="w-5 h-5" /> : <Filter className="w-5 h-5" />}
              </button>
            </div>
          )}

          {/* Desktop: Two-column layout, Mobile: Conditional layout */}
          <div className={`search-page-layout ${isMobile && isFiltersOpen ? 'mobile-filters-open' : ''}`}>
            {/* Filter Sidebar - Always visible on desktop, toggleable on mobile */}
            <div className={`search-filters-sidebar animate-fade-in ${isMobile && !isFiltersOpen ? 'hidden' : ''}`} style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
              <SecondFilterSidebar
                activeFilters={activeFilters} 
                handleFilterChange={handleFilterChange} 
                handleArrayFilterChange={handleArrayFilterChange} 
                onResetAllFilters={onResetAllFilters}
              />
            </div>
            
            {/* Search Results - Takes remaining space on desktop */}
            <div className="search-results-content animate-fade-in" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
              <SearchResults 
                hotels={hotels}
                loading={loading}
                error={error}
                searchTerm={activeFilters?.searchTerm}
                activeFilters={activeFilters}
              />
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
      
      {/* Connection Status Indicator */}
      <ConnectionIndicator />
    </div>
  );
}
