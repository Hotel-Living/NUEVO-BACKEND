
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
// JotForm utilities removed

declare global {
  interface Window {
    google: any;
    initMap: () => void;
  }
}

interface UseGoogleMapsProps {
  skipLoading?: boolean;
}

export const useGoogleMaps = ({ skipLoading = false }: UseGoogleMapsProps = {}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch Google Maps API key from secure edge function
  const fetchGoogleMapsApiKey = useCallback(async (): Promise<string | null> => {
    try {
      const { data, error } = await supabase.functions.invoke('get-maps-key');
      
      if (error) {
        console.error('Error fetching Google Maps API key:', error);
        return null;
      }
      
      return data?.apiKey || data?.key || null;
    } catch (error) {
      console.error('Failed to fetch Google Maps API key:', error);
      return null;
    }
  }, []);

  // JotForm conflict detection removed
  const shouldSkipLoading = skipLoading;

  const loadGoogleMapsScript = useCallback(async () => {
    // JotForm conflict detection removed
    if (shouldSkipLoading) {
      console.log('Skipping Google Maps API loading (manual override)');
      return;
    }

    if (window.google && window.google.maps) {
      setIsLoaded(true);
      return;
    }

    if (isLoading) return;

    setIsLoading(true);
    setError(null);

    const apiKey = await fetchGoogleMapsApiKey();
    
    if (!apiKey) {
      console.warn('Google Maps API key not available - address autocomplete will work in manual mode');
      setError('Google Maps API key not available');
      setIsLoading(false);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;

    script.onload = () => {
      setIsLoaded(true);
      setIsLoading(false);
    };

    script.onerror = () => {
      console.warn('Failed to load Google Maps API - address autocomplete will work in manual mode');
      setError('Failed to load Google Maps API');
      setIsLoading(false);
    };

    document.head.appendChild(script);
  }, [shouldSkipLoading, isLoading, fetchGoogleMapsApiKey]);

  const retryLoading = useCallback(() => {
    if (shouldSkipLoading) return;
    setError(null);
    setIsLoading(false);
    loadGoogleMapsScript();
  }, [loadGoogleMapsScript, shouldSkipLoading]);

  useEffect(() => {
    if (!shouldSkipLoading) {
      loadGoogleMapsScript();
    }
  }, [loadGoogleMapsScript, shouldSkipLoading]);

  return {
    isLoaded: shouldSkipLoading ? false : isLoaded,
    isLoading: shouldSkipLoading ? false : isLoading,
    error: shouldSkipLoading ? null : error,
    retryLoading
  };
};
