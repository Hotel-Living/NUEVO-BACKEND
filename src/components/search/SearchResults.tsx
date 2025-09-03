
import React from "react";
import { useNavigate } from "react-router-dom";
import { HotelCard } from "@/components/HotelCard";
import { NoResultsMessage } from "./NoResultsMessage";

interface Hotel {
  id: string;
  name: string;
  location: string;
  city?: string;
  country?: string;
  price_per_month: number;
  thumbnail?: string;
  theme?: string;
  category?: number;
  hotel_images?: Array<{ image_url: string, is_main?: boolean }>;
  themes?: Array<{ id: string; name: string }>;
  availableMonths?: string[];
  rates?: Record<string, number>;
  hotel_themes?: Array<{ themes?: { name: string } }>;
  hotel_activities?: Array<{ activities?: { name: string } }>;
  meal_plans?: string[];
  stay_lengths?: number[];
}

interface SearchResultsProps {
  hotels: Hotel[];
  loading: boolean;
  error: Error | null;
  searchTerm?: string;
  activeFilters?: any;
}

export function SearchResults({ hotels, loading, error, searchTerm, activeFilters }: SearchResultsProps) {
  const navigate = useNavigate();

  console.log("🔍 SearchResults component - received hotels:", hotels?.length || 0);

  if (loading) {
    console.log("⏳ SearchResults - showing loading state");
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-white">Loading hotels...</div>
      </div>
    );
  }

  if (error) {
    console.error("❌ SearchResults - showing error state:", error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    // Provide user-friendly error messages instead of raw technical errors
    const getUserFriendlyMessage = (msg: string) => {
      if (msg.includes('Failed to fetch') || msg.includes('Network Error') || msg.includes('fetch')) {
        return 'Unable to connect to our servers. Please check your internet connection and try again.';
      }
      if (msg.includes('timeout') || msg.includes('Timeout')) {
        return 'Request timed out. Please try again.';
      }
      if (msg.includes('Invalid') || msg.includes('invalid')) {
        return 'Please adjust your search filters and try again.';
      }
      if (msg.includes('[object Object]') || msg === 'Unknown error occurred') {
        return 'We\'re experiencing technical difficulties. Please try again later.';
      }
      return 'Unable to load hotels. Please try again or contact support if the problem persists.';
    };

    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="text-center max-w-md">
          <div className="text-red-400 mb-4">
            <svg className="mx-auto h-12 w-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-white text-lg font-semibold mb-2">Something went wrong</h3>
          <p className="text-gray-300 mb-4">{getUserFriendlyMessage(errorMessage)}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!hotels || hotels.length === 0) {
    console.warn("⚠️ SearchResults - no hotels to display");
    
    // Get the search term from various sources
    const displayTerm = searchTerm || 
                       activeFilters?.country || 
                       activeFilters?.location || 
                       activeFilters?.theme ||
                       "your search criteria";
    
    return <NoResultsMessage searchTerm={displayTerm} filters={activeFilters} />;
  }

  const handleHotelClick = (hotelId: string) => {
    console.log("🏨 Navigating to hotel:", hotelId);
    navigate(`/hotel/${hotelId}`);
  };

  console.log("✅ SearchResults - rendering", hotels.length, "hotels");

  return (
    <div className="space-y-6 px-2">
      <div className="text-white text-lg font-semibold">
        {hotels.length} hotel{hotels.length !== 1 ? 's' : ''} found
      </div>
      {/* Grid with equal height cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
        {hotels.map((hotel) => {
          // Extract city and country from location if they don't exist separately
          const locationParts = hotel.location?.split(', ') || [];
          const city = hotel.city || locationParts[0] || '';
          const country = hotel.country || locationParts[1] || '';
          
          // Get main image
          const mainImage = hotel.hotel_images?.find(img => img.is_main)?.image_url || 
                           hotel.hotel_images?.[0]?.image_url || 
                           hotel.thumbnail || 
                           "/placeholder.svg";

          // Convert themes format
          const themes = hotel.hotel_themes?.map(ht => ({
            id: ht.themes?.name || '',
            name: ht.themes?.name || ''
          })) || hotel.themes || [];

          console.log("🏨 Rendering hotel card for:", hotel.name);

          return (
            <HotelCard
              key={hotel.id}
              id={hotel.id}
              name={hotel.name}
              city={city}
              country={country}
              stars={hotel.category || 0}
              pricePerMonth={hotel.price_per_month}
              themes={themes}
              image={mainImage}
              availableMonths={hotel.availableMonths}
              rates={hotel.rates}
              hotel_themes={hotel.hotel_themes}
              hotel_activities={hotel.hotel_activities}
              meal_plans={hotel.meal_plans}
              location={hotel.location}
              thumbnail={hotel.thumbnail}
              onClick={() => handleHotelClick(hotel.id)}
              stayLengths={[]}
              availabilityPackages={[]}
            />
          );
        })}
      </div>
    </div>
  );
}
