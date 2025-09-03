/**
 * Standard pricing system for all hotels based on exact price tables
 * Replaces previous pricing calculations with fixed rates
 */

export interface PricingParams {
  hotelCategory: number; // 3 or 4 stars
  duration: number; // 8, 15, 22, 29 days
  roomType: 'double' | 'single';
  mealPlan: string; // room_only, breakfast, half_board, full_board, all_inclusive
}

/**
 * Standard price tables - exact prices as specified
 */
const STANDARD_PRICING = {
  3: { // 3-star hotels
    double: {
      8: { room_only: 120, breakfast: 180, half_board: 240, full_board: 300, all_inclusive: 300 },
      15: { room_only: 220, breakfast: 330, half_board: 440, full_board: 550, all_inclusive: 550 },
      22: { room_only: 320, breakfast: 480, half_board: 640, full_board: 800, all_inclusive: 800 },
      29: { room_only: 400, breakfast: 600, half_board: 800, full_board: 1000, all_inclusive: 1000 }
    },
    single: {
      8: { room_only: 160, breakfast: 240, half_board: 320, full_board: 400, all_inclusive: 400 },
      15: { room_only: 300, breakfast: 450, half_board: 600, full_board: 750, all_inclusive: 750 },
      22: { room_only: 430, breakfast: 645, half_board: 860, full_board: 1075, all_inclusive: 1075 },
      29: { room_only: 540, breakfast: 810, half_board: 1080, full_board: 1350, all_inclusive: 1350 }
    }
  },
  4: { // 4-star hotels
    double: {
      8: { room_only: 170, breakfast: 255, half_board: 340, full_board: 425, all_inclusive: 425 },
      15: { room_only: 320, breakfast: 480, half_board: 640, full_board: 800, all_inclusive: 800 },
      22: { room_only: 480, breakfast: 720, half_board: 960, full_board: 1200, all_inclusive: 1200 },
      29: { room_only: 640, breakfast: 960, half_board: 1280, full_board: 1600, all_inclusive: 1600 }
    },
    single: {
      8: { room_only: 230, breakfast: 340, half_board: 460, full_board: 575, all_inclusive: 575 },
      15: { room_only: 430, breakfast: 645, half_board: 860, full_board: 1075, all_inclusive: 1075 },
      22: { room_only: 650, breakfast: 975, half_board: 1300, full_board: 1625, all_inclusive: 1625 },
      29: { room_only: 865, breakfast: 1300, half_board: 1730, full_board: 2160, all_inclusive: 2160 }
    }
  }
} as const;

/**
 * Normalize meal plan names to standard keys
 */
function normalizeMealPlan(mealPlan: string | null | undefined): keyof typeof STANDARD_PRICING[3]['double'][8] {
  if (!mealPlan) return 'half_board'; // Default fallback
  
  const normalized = mealPlan.toLowerCase().trim();
  
  // Map various meal plan names to our standard keys
  if (normalized.includes('room') || normalized.includes('aloj') || normalized === 'solo alojamiento') {
    return 'room_only';
  }
  if (normalized.includes('breakfast') || normalized.includes('desay') || normalized.includes('desayuno')) {
    return 'breakfast';
  }
  if (normalized.includes('half') || normalized.includes('media') || normalized.includes('demipensiune')) {
    return 'half_board';
  }
  if (normalized.includes('full') || normalized.includes('completa') || normalized.includes('pensiune completă')) {
    return 'full_board';
  }
  if (normalized.includes('all') || normalized.includes('todo') || normalized.includes('tudo')) {
    return 'all_inclusive';
  }
  
  // Direct key matches
  if (['room_only', 'breakfast', 'half_board', 'full_board', 'all_inclusive'].includes(normalized)) {
    return normalized as keyof typeof STANDARD_PRICING[3]['double'][8];
  }
  
  return 'half_board'; // Default fallback
}

/**
 * Get standard price for given parameters
 */
export function getStandardPrice(params: PricingParams): number | null {
  const { hotelCategory, duration, roomType, mealPlan } = params;
  
  // Validate hotel category
  if (![3, 4].includes(hotelCategory)) {
    console.warn(`Invalid hotel category: ${hotelCategory}, defaulting to 3`);
    return getStandardPrice({ ...params, hotelCategory: 3 });
  }
  
  // Validate duration
  if (![8, 15, 22, 29].includes(duration)) {
    console.warn(`Invalid duration: ${duration}, no standard pricing available`);
    return null;
  }
  
  // Validate room type
  if (!['double', 'single'].includes(roomType)) {
    console.warn(`Invalid room type: ${roomType}, defaulting to double`);
    return getStandardPrice({ ...params, roomType: 'double' });
  }
  
  const normalizedMealPlan = normalizeMealPlan(mealPlan);
  
  try {
    const categoryPricing = STANDARD_PRICING[hotelCategory as 3 | 4];
    const roomTypePricing = categoryPricing[roomType];
    const durationPricing = roomTypePricing[duration as 8 | 15 | 22 | 29];
    const price = durationPricing[normalizedMealPlan];
    
    if (typeof price !== 'number' || price <= 0) {
      console.warn(`Invalid price found: ${price} for params:`, params);
      return null;
    }
    
    return price;
  } catch (error) {
    console.error('Error getting standard price:', error, params);
    return null;
  }
}

/**
 * Get all available meal plans for a hotel category and duration
 */
export function getAvailableMealPlans(hotelCategory: number, duration: number): Array<{
  key: string;
  label: string;
  doublePrice: number | null;
  singlePrice: number | null;
}> {
  const mealPlans = [
    { key: 'room_only', label: 'Room Only' },
    { key: 'breakfast', label: 'Breakfast Included' },
    { key: 'half_board', label: 'Half Board' },
    { key: 'full_board', label: 'Full Board' },
    { key: 'all_inclusive', label: 'All Inclusive' }
  ];
  
  return mealPlans.map(plan => ({
    ...plan,
    doublePrice: getStandardPrice({ 
      hotelCategory, 
      duration, 
      roomType: 'double', 
      mealPlan: plan.key 
    }),
    singlePrice: getStandardPrice({ 
      hotelCategory, 
      duration, 
      roomType: 'single', 
      mealPlan: plan.key 
    })
  }));
}

/**
 * Validate if given parameters have standard pricing available
 */
export function hasStandardPricing(hotelCategory: number, duration: number): boolean {
  return [3, 4].includes(hotelCategory) && [8, 15, 22, 29].includes(duration);
}