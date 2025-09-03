
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { HotelDetailProps, RoomType } from "@/types/hotel";

const fetchHotelDetail = async (id: string | undefined): Promise<HotelDetailProps | null> => {
  if (!id) return null;
  
  try {
    console.log("Fetching hotel detail for ID:", id);
    
    // Get current user to check if they own this hotel
    const { data: { user } } = await supabase.auth.getUser();
    console.log("Current user for hotel access:", user?.id);
    
    // Use public view for approved hotels, fall back to hotels table for authenticated users
    let data, error;
    
    // First try the public view (accessible to all users)
    const { data: publicData, error: publicError } = await supabase
      .from("hotels_public_view")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    
    if (!publicError && publicData) {
      // Get additional relations from separate queries for public data
      const [imagesResult, themesResult, activitiesResult] = await Promise.all([
        supabase.from("hotel_images").select("*").eq("hotel_id", id),
        supabase.from("hotel_themes").select("theme_id, themes(*)").eq("hotel_id", id),
        supabase.from("hotel_activities").select("activity_id, activities(*)").eq("hotel_id", id)
      ]);
      
      data = {
        ...publicData,
        hotel_images: imagesResult.data || [],
        hotel_themes: themesResult.data || [],
        hotel_activities: activitiesResult.data || []
      };
      error = null;
    } else {
      // Fall back to hotels table for authenticated users (owners/admins)
      const hotelResult = await supabase
        .from("hotels")
        .select(`
          *,
          hotel_images(*),
          hotel_themes!hotel_id(
            theme_id,
            themes(*)
          ),
          hotel_activities!hotel_id(
            activity_id,
            activities(*)
          )
        `)
        .eq("id", id)
        .single();
      
      data = hotelResult.data;
      error = hotelResult.error;
    }
      
    if (error) throw error;
    
    if (!data) {
      console.log("No hotel found with ID:", id);
      return null;
    }
    
    // Check access permissions:
    // 1. If hotel is approved, everyone can see it
    // 2. If hotel is pending/rejected, only the owner or admin can see it
    const isOwner = user && data.owner_id === user.id;
    const isApproved = data.status === 'approved';
    
    // Check if user is admin
    let isAdmin = false;
    if (user) {
      const { data: adminCheck } = await supabase
        .from('admin_users')
        .select('id')
        .eq('id', user.id)
        .maybeSingle();
      isAdmin = !!adminCheck;
    }
    
    if (!isApproved && !isOwner && !isAdmin) {
      console.log("Access denied: Hotel is not approved and user is not the owner or admin");
      return null;
    }
    
    console.log("Access granted:", { isOwner, isApproved, status: data.status });
    console.log("Fetched hotel data:", data);
    console.log("Hotel images count:", data.hotel_images?.length || 0);
    
    // Extract hotel features from features_hotel object - handle null safely
    const hotelFeatures = data.features_hotel && typeof data.features_hotel === 'object'
      ? Object.entries(data.features_hotel)
          .filter(([_, isSelected]) => isSelected)
          .map(([feature]) => feature)
      : [];
      
    // Extract room features from features_room object - handle null safely
    const roomFeatures = data.features_room && typeof data.features_room === 'object'
      ? Object.entries(data.features_room)
          .filter(([_, isSelected]) => isSelected)
          .map(([feature]) => feature)
      : [];
    
    // Extract themes - handle null safely with proper structure validation
    const themes = data.hotel_themes && Array.isArray(data.hotel_themes)
      ? data.hotel_themes
          .filter(themeData => themeData && themeData.themes && typeof themeData.themes === 'object' && themeData.themes.name)
          .map(themeData => themeData.themes)
      : [];

    // Extract activities - handle null safely with proper structure validation
    const activities = data.hotel_activities && Array.isArray(data.hotel_activities)
      ? data.hotel_activities
          .filter(item => item && item.activities && typeof item.activities === 'object' && item.activities.name)
          .map(item => item.activities.name)
      : [];
    
    // Process room_types to ensure they match the RoomType interface - handle null safely
    const processedRoomTypes = data.room_types && Array.isArray(data.room_types)
      ? data.room_types.map((room: any) => ({
          id: room?.id || `room-${Math.random().toString(36).substr(2, 9)}`,
          name: room?.name || 'Unnamed Room',
          description: room?.description || '',
          maxOccupancy: room?.maxOccupancy || 1,
          size: room?.size || 0,
          roomCount: room?.roomCount || 0,
          baseRate: room?.baseRate || room?.basePrice || 0,
          basePrice: room?.basePrice || room?.baseRate || 0,
          rates: room?.rates || {},
          images: room?.images || [],
          availabilityDates: room?.availabilityDates || []
        }))
      : [];
    
    // Safely handle dynamic pricing fields with proper fallbacks
    const enablePriceIncrease = Boolean(data?.enable_price_increase ?? false);
    const priceIncreaseCap = Number(data?.price_increase_cap ?? 20);
    
    // Process hotel images with proper validation
    const processedHotelImages = Array.isArray(data?.hotel_images) 
      ? data.hotel_images.filter(img => img && typeof img === 'object' && img.image_url && typeof img.image_url === 'string' && img.image_url.trim() !== '')
      : [];
    
    console.log("Processed hotel images:", processedHotelImages.length);
    
    // COMPREHENSIVE SAFE DEFAULTS - ALL FIELDS GUARANTEED TO EXIST
    const result = {
      // Core identification
      id: data?.id || '',
      name: data?.name || 'Hotel Name',
      
      // Location fields - guaranteed non-null
      address: data?.address || '',
      city: data?.city || '',
      country: data?.country || '',
      postal_code: data?.postal_code || '',
      latitude: data?.latitude || null,
      longitude: data?.longitude || null,
      
      // Content fields - guaranteed non-null strings
      description: data?.description || '',
      atmosphere: data?.atmosphere || '',
      ideal_guests: data?.ideal_guests || '',
      perfect_location: data?.perfect_location || '',
      room_description: data?.room_description || '',
      
      // Property details - guaranteed non-null
      property_type: data?.property_type || 'hotel',
      style: data?.style || '',
      category: Number(data?.category) || 3,
      
      // Pricing - guaranteed numbers
      price_per_month: Number(data?.price_per_month) || 0,
      enable_price_increase: enablePriceIncrease,
      price_increase_cap: priceIncreaseCap,
      enablePriceIncrease: enablePriceIncrease,
      priceIncreaseCap: priceIncreaseCap,
      
      // Images - guaranteed array
      main_image_url: data?.main_image_url || '',
      hotel_images: processedHotelImages,
      
      // Arrays - guaranteed to exist and be arrays
      available_months: Array.isArray(data?.available_months) ? data.available_months : [],
      stay_lengths: Array.isArray(data?.stay_lengths) ? data.stay_lengths : [8, 15, 22, 29],
      meal_plans: Array.isArray(data?.meal_plans) && data.meal_plans.length > 0 ? data.meal_plans : ['half_board'],
      room_types: processedRoomTypes,
      
      // JSONB Objects - guaranteed structure
      rates: (data?.rates && typeof data.rates === 'object' && !Array.isArray(data.rates)) ? data.rates : {},
      features_hotel: (data?.features_hotel && typeof data.features_hotel === 'object' && !Array.isArray(data.features_hotel)) ? data.features_hotel : {},
      features_room: (data?.features_room && typeof data.features_room === 'object' && !Array.isArray(data.features_room)) ? data.features_room : {},
      pricingMatrix: Array.isArray(data?.pricingMatrix) ? data.pricingMatrix : [],
      
      // Banking info - guaranteed structure or null
      banking_info: (data?.banking_info && typeof data.banking_info === 'object' && !Array.isArray(data.banking_info)) ? {
        bank_name: (data.banking_info as any)?.bank_name || null,
        iban_account: (data.banking_info as any)?.iban_account || null,
        swift_bic: (data.banking_info as any)?.swift_bic || null,
        bank_country: (data.banking_info as any)?.bank_country || null,
        account_holder: (data.banking_info as any)?.account_holder || null
      } : {
        bank_name: null,
        iban_account: null,
        swift_bic: null,
        bank_country: null,
        account_holder: null
      },
      
      // Laundry service - guaranteed structure
      laundry_service: (data?.laundry_service && typeof data.laundry_service === 'object' && !Array.isArray(data.laundry_service)) ? {
        available: Boolean((data.laundry_service as any)?.available),
        self_service: Boolean((data.laundry_service as any)?.self_service),
        full_service: Boolean((data.laundry_service as any)?.full_service),
        external_redirect: (data.laundry_service as any)?.external_redirect || null,
        pricing: (data.laundry_service as any)?.pricing || null
      } : {
        available: Boolean(data?.weekly_laundry_included || data?.external_laundry_available),
        self_service: Boolean(data?.external_laundry_available),
        full_service: Boolean(data?.weekly_laundry_included),
        external_redirect: null,
        pricing: null
      },
      
      // Relations - guaranteed proper structure
      hotel_themes: Array.isArray(data?.hotel_themes) ? data.hotel_themes.map(themeData => ({
        theme_id: themeData?.theme_id || '',
        themes: (themeData?.themes && typeof themeData.themes === 'object') ? {
          id: themeData.themes.id || '',
          name: themeData.themes.name || '',
          description: themeData.themes.description || null,
          category: themeData.themes.category || null
        } : {
          id: '',
          name: '',
          description: null,
          category: null
        }
      })) : [],
      
      hotel_activities: Array.isArray(data?.hotel_activities) ? data.hotel_activities.map(activityData => ({
        activity_id: activityData?.activity_id || '',
        activities: (activityData?.activities && typeof activityData.activities === 'object') ? {
          id: activityData.activities.id || '',
          name: activityData.activities.name || '',
          category: activityData.activities.category || null
        } : {
          id: '',
          name: '',
          category: null
        }
      })) : [],
      
      // Processed arrays for frontend
      hotelFeatures,
      roomFeatures,
      activities,
      themes,
      
      // Optional fields with safe defaults
      additional_amenities: Array.isArray(data?.additional_amenities) ? data.additional_amenities : [],
      special_features: Array.isArray(data?.special_features) ? data.special_features : [],
      accessibility_features: Array.isArray(data?.accessibility_features) ? data.accessibility_features : [],
      house_rules: Array.isArray(data?.house_rules) ? data.house_rules : [],
      custom_highlights: Array.isArray(data?.custom_highlights) ? data.custom_highlights : [],
      check_in_instructions: data?.check_in_instructions || null,
      local_recommendations: data?.local_recommendations || null,
      cancellation_policy: data?.cancellation_policy || null,
      additional_data: (data?.additional_data && typeof data.additional_data === 'object') ? data.additional_data : {},
      
      // System fields
      status: data?.status || 'pending',
      created_at: data?.created_at || '',
      updated_at: data?.updated_at || '',
      owner_id: data?.owner_id || null,
      check_in_weekday: data?.check_in_weekday || 'Monday',
      is_featured: Boolean(data?.is_featured),
      terms: data?.terms || null
    } as HotelDetailProps;
    
    console.log("Successfully processed hotel data for:", data.name);
    console.log("Final hotel_images count:", result.hotel_images.length);
    
    return result;
  } catch (error) {
    console.error("Error fetching hotel details:", error);
    throw error;
  }
};

export function useHotelDetail(id: string | undefined) {
  return useQuery({
    queryKey: ["hotel", id],
    queryFn: () => fetchHotelDetail(id),
    enabled: !!id,
  });
}
