import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { FilterState } from "@/components/filters/FilterTypes";

interface Hotel {
  id: string;
  name: string;
  location: string;
  price_per_month: number;
  category?: number;
  thumbnail?: string;
  theme?: string;
  country?: string;
  city?: string;
  status?: string;
  hotel_themes?: Array<{
    themes?: {
      name: string;
    };
  }>;
  hotel_activities?: Array<{
    activities?: {
      name: string;
    };
  }>;
}

interface UseHotelsProps {
  initialFilters?: FilterState;
}

export function useHotels({ initialFilters }: UseHotelsProps = {}) {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [filters, setFilters] = useState<FilterState>(initialFilters || {});

  const fetchHotels = async (currentFilters: FilterState = {}) => {
    console.log('🔍 fetchHotels called with filters:', currentFilters);
    setLoading(true);
    setError(null);

    try {
      console.log('🔍 Building optimized query with filters:', currentFilters);
      
      // Use the new comprehensive view for better performance
      let query = supabase
        .from('hotels_with_filters_view')
        .select('*');

      // Apply direct field filters first (most efficient)
      
      // Apply country filter
      if (currentFilters.country && currentFilters.country.trim() !== '') {
        console.log('🌍 Applying country filter:', currentFilters.country);
        query = query.eq('country', currentFilters.country);
      }

      // Apply location/city filter
      if (currentFilters.location && currentFilters.location.trim() !== '') {
        console.log('📍 Applying location filter:', currentFilters.location);
        query = query.eq('city', currentFilters.location);
      }

      // Apply price range filters
      if (currentFilters.minPrice !== undefined && currentFilters.minPrice !== null && currentFilters.minPrice > 0) {
        console.log('💰 Applying min price filter:', currentFilters.minPrice);
        query = query.gte('price_per_month', currentFilters.minPrice);
      }
      
      if (currentFilters.maxPrice !== undefined && currentFilters.maxPrice !== null && currentFilters.maxPrice !== 999999 && currentFilters.maxPrice > 0) {
        console.log('💰 Applying max price filter:', currentFilters.maxPrice);
        query = query.lte('price_per_month', currentFilters.maxPrice);
      }

      // Apply property type filter
      if (currentFilters.propertyType && currentFilters.propertyType.trim() !== '') {
        console.log('🏨 Applying property type filter:', currentFilters.propertyType);
        query = query.eq('property_type', currentFilters.propertyType);
      }

      // Apply property style filter
      if (currentFilters.propertyStyle && currentFilters.propertyStyle.trim() !== '') {
        console.log('🎨 Applying property style filter:', currentFilters.propertyStyle);
        query = query.eq('style', currentFilters.propertyStyle);
      }

      // Apply stars/category filter
      if (currentFilters.stars && currentFilters.stars.length > 0) {
        console.log('⭐ Applying stars filter:', currentFilters.stars);
        query = query.in('category', currentFilters.stars.map(s => parseInt(s)));
      }

      // Apply month filter (check available_months array)
      if (currentFilters.month && currentFilters.month.trim() !== '') {
        console.log('📅 Applying month filter:', currentFilters.month);
        
        // Handle both date formats in the database:
        // Format 1: "September", "October" (full month names)
        // Format 2: "2025-09", "2024-09" (YYYY-MM format)
        
        const monthValue = currentFilters.month;
        const monthMapping: Record<string, string[]> = {
          'january': ['January', '2024-01', '2025-01', '2026-01'],
          'february': ['February', '2024-02', '2025-02', '2026-02'],
          'march': ['March', '2024-03', '2025-03', '2026-03'],
          'april': ['April', '2024-04', '2025-04', '2026-04'],
          'may': ['May', '2024-05', '2025-05', '2026-05'],
          'june': ['June', '2024-06', '2025-06', '2026-06'],
          'july': ['July', '2024-07', '2025-07', '2026-07'],
          'august': ['August', '2024-08', '2025-08', '2026-08'],
          'september': ['September', '2024-09', '2025-09', '2026-09'],
          'october': ['October', '2024-10', '2025-10', '2026-10'],
          'november': ['November', '2024-11', '2025-11', '2026-11'],
          'december': ['December', '2024-12', '2025-12', '2026-12']
        };

        const possibleValues = monthMapping[monthValue.toLowerCase()] || [monthValue];
        console.log('📅 DEBUG: Month filter possible values:', possibleValues);
        
        // Use overlaps to match any of the possible month formats
        query = query.overlaps('available_months', possibleValues);
      }

      // Apply atmosphere filter
      if (currentFilters.atmosphere && currentFilters.atmosphere.trim() !== '') {
        console.log('🌟 Applying atmosphere filter:', currentFilters.atmosphere);
        query = query.eq('atmosphere', currentFilters.atmosphere);
      }

      // Apply search term filter
      if (currentFilters.searchTerm && currentFilters.searchTerm.trim() !== '') {
        console.log('🔍 Applying search term filter:', currentFilters.searchTerm);
        const searchTerm = currentFilters.searchTerm.trim().toLowerCase();
        query = query.or(`name.ilike.%${searchTerm}%,description.ilike.%${searchTerm}%,city.ilike.%${searchTerm}%,country.ilike.%${searchTerm}%`);
      }

      // Apply themes/affinities filter using the new array field
      if (currentFilters.affinities && currentFilters.affinities.length > 0) {
        console.log('🎭 Applying affinities filter:', currentFilters.affinities);
        console.log('🎭 DEBUG: Filter values being used:', currentFilters.affinities);
        // Use the theme_names array from the view for efficient filtering
        query = query.overlaps('theme_names', currentFilters.affinities);
      }

      // Apply activities filter using the new array field
      if (currentFilters.activities && currentFilters.activities.length > 0) {
        console.log('🏃 Applying activities filter:', currentFilters.activities);
        
        // Map English keys back to Spanish database names for consistency
        const activityKeyToName: Record<string, string> = {
          'bachata_dancing': 'Baile Bachata',
          'classical_dancing': 'Baile Clásico',
          'ballroom_dancing': 'Baile de Salón',
          'rock_roll_dancing': 'Baile Rock & Roll',
          'salsa_dancing': 'Baile Salsa',
          'tango_dancing': 'Baile Tango',
          'ballet_dance': 'Ballet & Danza',
          'relaxing_yoga': 'Yoga Relax',
          'spanish_cooking_workshop': 'Taller Cocina Española',
          'hiking': 'Senderismo',
          'spa_massage': 'Spa & Masaje',
          'wine_tasting': 'Cata de Vinos',
          'fitness': 'Fitness',
          'meditation': 'Meditación',
          'live_music': 'Música en Vivo'
        };
        
        const activityNames = currentFilters.activities.map(key => 
          activityKeyToName[key] || key
        );
        
        // Use the activity_names array from the view for efficient filtering
        query = query.overlaps('activity_names', activityNames);
      }

      // Apply stay length filter using availability packages
      if (currentFilters.stayLengths && currentFilters.stayLengths.trim() !== '') {
        console.log('📅 Applying stay length filter:', currentFilters.stayLengths);
        const durationDays = parseInt(currentFilters.stayLengths.split(' ')[0]);
        
        // Get hotels that have packages with this duration
        const { data: packages, error: packagesError } = await supabase
          .from('availability_packages_public_view')
          .select('hotel_id')
          .eq('duration_days', durationDays);
        
        if (packagesError) {
          console.error('❌ Error fetching packages (stay length):', packagesError);
        } else {
          const packageHotelIds = packages?.map(p => p.hotel_id) || [];
          if (packageHotelIds.length > 0) {
            query = query.in('id', packageHotelIds);
          } else {
            // No packages found for this duration, return empty result
            setHotels([]);
            return;
          }
        }
      }

      // Apply meal plans filter using availability packages
      if (currentFilters.mealPlans && currentFilters.mealPlans.length > 0) {
        console.log('🍽️ Applying meal plans filter:', currentFilters.mealPlans);
        
        // Map filter values to database values
        const mealPlanMapping: Record<string, string> = {
          'accommodationOnly': 'room_only',
          'breakfastIncluded': 'breakfast', 
          'halfBoard': 'half_board',
          'fullBoard': 'full_board',
          'allInclusive': 'all_inclusive',
          'room_only': 'room_only', // Direct match
          'breakfast': 'breakfast', // Direct match
          'half_board': 'half_board', // Direct match
          'full_board': 'full_board', // Direct match
          'all_inclusive': 'all_inclusive' // Direct match
        };
        
        const mappedMealPlans = currentFilters.mealPlans.map(plan => 
          mealPlanMapping[plan] || plan
        ).filter(Boolean);
        
        console.log('🍽️ Mapped meal plans for database:', mappedMealPlans);
        
        // Get hotels that have packages with these meal plans
        const { data: packages, error: packagesError } = await supabase
          .from('availability_packages_public_view')
          .select('hotel_id')
          .in('meal_plan', mappedMealPlans);
        
        if (packagesError) {
          console.error('❌ Error fetching packages (meal plans):', packagesError);
        } else {
          const mealPlanHotelIds = packages?.map(p => p.hotel_id) || [];
          console.log('🍽️ Found hotels with meal plans:', mealPlanHotelIds.length);
          if (mealPlanHotelIds.length > 0) {
            query = query.in('id', mealPlanHotelIds);
          } else {
            // No packages found for these meal plans, return empty result
            setHotels([]);
            return;
          }
        }
      }

      // Apply hotel features filter using JSONB operations
      if (currentFilters.hotelFeatures && currentFilters.hotelFeatures.length > 0) {
        console.log('🏨 Applying hotel features filter:', currentFilters.hotelFeatures);
        
        // Get hotels that have any of the required features in their features_hotel JSONB
        const { data: hotelFeatureHotels, error: hotelFeaturesError } = await supabase
          .from('hotels')
          .select('id')
          .or(currentFilters.hotelFeatures.map(feature => 
            `features_hotel->>'${feature.toLowerCase().replace(/\s+/g, '_')}' = 'true'`
          ).join(','));
        
        if (hotelFeaturesError) {
          console.error('❌ Error fetching hotels by features:', hotelFeaturesError);
        } else {
          const hotelFeatureIds = hotelFeatureHotels?.map(h => h.id) || [];
          console.log('🏨 Found hotels with features:', hotelFeatureIds.length);
          if (hotelFeatureIds.length > 0) {
            query = query.in('id', hotelFeatureIds);
          } else {
            // No hotels found with these features, return empty result
            setHotels([]);
            return;
          }
        }
      }

      // Apply room features filter using JSONB operations
      if (currentFilters.roomFeatures && currentFilters.roomFeatures.length > 0) {
        console.log('🛏️ Applying room features filter:', currentFilters.roomFeatures);
        
        // Get hotels that have any of the required room features in their features_room JSONB
        const { data: roomFeatureHotels, error: roomFeaturesError } = await supabase
          .from('hotels')
          .select('id')
          .or(currentFilters.roomFeatures.map(feature => 
            `features_room->>'${feature.toLowerCase().replace(/\s+/g, '_')}' = 'true'`
          ).join(','));
        
        if (roomFeaturesError) {
          console.error('❌ Error fetching hotels by room features:', roomFeaturesError);
        } else {
          const roomFeatureIds = roomFeatureHotels?.map(h => h.id) || [];
          console.log('🛏️ Found hotels with room features:', roomFeatureIds.length);
          if (roomFeatureIds.length > 0) {
            query = query.in('id', roomFeatureIds);
          } else {
            // No hotels found with these room features, return empty result
            setHotels([]);
            return;
          }
        }
      }

      const response = await query;

      console.log('🔍 Optimized Supabase response:', {
        data: response.data?.length ? `${response.data.length} hotels` : 'No data',
        error: response.error,
        filtersApplied: Object.keys(currentFilters).filter(key => {
          const value = currentFilters[key as keyof FilterState];
          return value !== null && value !== undefined && 
                 (Array.isArray(value) ? value.length > 0 : value !== '');
        })
      });

      if (response.error) {
        console.error('❌ Supabase query error:', response.error);
        throw response.error;
      }

      if (!response.data) {
        console.log('📊 No hotels found for current filters');
        setHotels([]);
        return;
      }

      console.log(`✅ Query executed successfully, found ${response.data.length} hotels`);

      const transformedHotels: Hotel[] = response.data.map(hotel => ({
        id: hotel.id,
        name: hotel.name || 'Unnamed Hotel',
        location: `${hotel.city || 'Unknown City'}, ${hotel.country || 'Unknown Country'}`,
        city: hotel.city || 'Unknown City',
        country: hotel.country || 'Unknown Country',
        category: hotel.category || 0,
        price_per_month: hotel.price_per_month || 0,
        thumbnail: hotel.main_image_url || hotel.main_image_url || '',
        status: (hotel as any).status || 'approved',
        theme: (hotel as any).theme_names?.join(', ') || '',
        hotel_themes: ((hotel as any).theme_names || []).map((name: string) => ({ themes: { name } })),
        hotel_activities: ((hotel as any).activity_names || []).map((name: string) => ({ activities: { name } }))
      }));

      setHotels(transformedHotels);

    } catch (err) {
      console.error('❌ DETAILED ERROR in fetchHotels:', err);
      console.error('❌ Error type:', typeof err);
      console.error('❌ Error constructor:', err?.constructor?.name);
      console.error('❌ Error message:', err?.message);
      console.error('❌ Error stack:', err?.stack);
      
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      console.error('❌ Query failed:', errorMessage);
      setError(new Error(`Failed to fetch hotels: ${errorMessage}`));
      setHotels([]);
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters: Partial<FilterState>) => {
    console.log('🔄 updateFilters called with:', newFilters);
    console.log('🔍 Current filters before update:', filters);
    const updatedFilters = { ...filters, ...newFilters };
    console.log('🎯 updatedFilters result:', updatedFilters);
    
    // Check specifically for hotel and room features
    if (updatedFilters.hotelFeatures || updatedFilters.roomFeatures) {
      console.log('🏨 HOTEL FEATURES detected in filters:', updatedFilters.hotelFeatures);
      console.log('🛏️ ROOM FEATURES detected in filters:', updatedFilters.roomFeatures);
    }
    
    setFilters(updatedFilters);
    console.log('🚀 About to call fetchHotels with updated filters');
    fetchHotels(updatedFilters);
  };

  useEffect(() => {
    fetchHotels(filters);
  }, []);

  return {
    hotels,
    loading,
    error,
    filters,
    updateFilters,
    refetch: () => fetchHotels(filters)
  };
}