import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { AvailabilityPackage } from '@/types/availability-package';

interface UseRealTimeAvailabilityProps {
  hotelId?: string;
}

export function useRealTimeAvailability({ hotelId }: UseRealTimeAvailabilityProps) {
  const [packages, setPackages] = useState<AvailabilityPackage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const fetchPackages = useCallback(async () => {
    if (!hotelId) {
      setPackages([]);
      setIsLoading(false);
      return;
    }

    try {
      setError(null);
      
      // Fetch packages and hotel information
      const [packagesResult, hotelResult] = await Promise.all([
        supabase
          .from('availability_packages')
          .select('*')
          .eq('hotel_id', hotelId),
        supabase
          .from('hotels_public_view')
          .select('category, name')
          .eq('id', hotelId)
          .single()
      ]);

      if (packagesResult.error) {
        throw packagesResult.error;
      }

      if (hotelResult.error) {
        console.warn('Could not fetch hotel information:', hotelResult.error);
      }

      let packages = (packagesResult.data || []).map(pkg => ({
        ...pkg,
        room_type: pkg.room_type || 'Double Room',
        occupancy_mode: pkg.occupancy_mode || 'per_person'
      })) as AvailabilityPackage[];

      // Generate fallback packages if none exist
      if (packages.length === 0 && hotelResult.data) {
        console.log(`No packages found for hotel ${hotelId}, generating fallback packages`);
        
        const hotelName = hotelResult.data.name || 'Hotel';
        const fallbackPackages = generateFallbackPackages(hotelId, hotelName);
        packages = fallbackPackages;
      }

      // Process packages to add availability status and apply sorting
      const processedPackages = packages
        .map((pkg) => ({
          ...pkg,
          isAvailable: pkg.available_rooms > 0,
          isSoldOut: pkg.available_rooms === 0
        }))
        .sort((a, b) => {
          // First: sort by start_date (ascending - nearest first)
          const dateA = new Date(a.start_date).getTime();
          const dateB = new Date(b.start_date).getTime();
          if (dateA !== dateB) return dateA - dateB;
          
          // Second: sort by price (ascending - lowest first)
          const priceA = a.current_price_usd;
          const priceB = b.current_price_usd;
          if (priceA !== priceB) return priceA - priceB;
          
          // Third: sort by duration (descending - longer first)
          return b.duration_days - a.duration_days;
        });

      setPackages(processedPackages);
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Error fetching packages:', err);
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  }, [hotelId]);

  // Generate simple fallback packages
  const generateFallbackPackages = (
    hotelId: string, 
    hotelName: string
  ): AvailabilityPackage[] => {
    const durations = [8, 15, 22, 29];
    
    // Generate packages with future dates (2-6 months ahead)
    const baseDate = new Date();
    baseDate.setMonth(baseDate.getMonth() + 2);
    
    return durations.map((duration, index) => {
      const startDate = new Date(baseDate);
      startDate.setMonth(startDate.getMonth() + index);
      startDate.setDate(1);
      
      const endDate = new Date(startDate);
      endDate.setDate(startDate.getDate() + duration - 1);
      
      // Simple pricing based on duration
      const basePrice = 800 + (duration * 15); // $800 + $15 per day
      
      return {
        id: `fallback-${hotelId}-${duration}-${index}`,
        hotel_id: hotelId,
        start_date: startDate.toISOString().split('T')[0],
        end_date: endDate.toISOString().split('T')[0],
        duration_days: duration,
        total_rooms: 10,
        available_rooms: 8,
        room_type: 'Double Room',
        occupancy_mode: 'per_person',
        base_price_usd: basePrice,
        current_price_usd: basePrice,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        isAvailable: true,
        isSoldOut: false,
        isFallback: true
      };
    }).filter(Boolean) as AvailabilityPackage[];
  };

  // Set up real-time subscription for availability changes
  useEffect(() => {
    if (!hotelId) return;

    fetchPackages();

    // Subscribe to real-time changes for availability packages
    const channel = supabase
      .channel('package-availability-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'availability_packages',
          filter: `hotel_id=eq.${hotelId}`
        },
        (payload) => {
          console.log('Package availability changed:', payload);
          fetchPackages();
        }
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'bookings',
          filter: `hotel_id=eq.${hotelId}`
        },
        (payload) => {
          console.log('Booking changed, refreshing availability:', payload);
          fetchPackages();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [hotelId, fetchPackages]);

  // Manual refresh function
  const refreshAvailability = useCallback(() => {
    setIsLoading(true);
    fetchPackages();
  }, [fetchPackages]);

  return {
    packages,
    isLoading,
    error,
    lastUpdated,
    refreshAvailability
  };
}