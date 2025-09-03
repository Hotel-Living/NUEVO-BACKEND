import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SplashScreen } from './SplashScreen';

interface SplashScreenWrapperProps {
  children: React.ReactNode;
}

export function SplashScreenWrapper({ children }: SplashScreenWrapperProps) {
  const location = useLocation();
  const [showSplash, setShowSplash] = useState(false);
  const [isFirstLoad, setIsFirstLoad] = useState(false);

  useEffect(() => {
    // Never show splash for association routes
    if (location.pathname.startsWith('/association/')) {
      setShowSplash(false);
      setIsFirstLoad(false);
      return;
    }

    // Check if this is the first load in this session from an external source
    const hasSeenSplash = sessionStorage.getItem('has-seen-splash');
    const isInternalNavigation = sessionStorage.getItem('is-internal-navigation');
    
    if (!hasSeenSplash && !isInternalNavigation) {
      // This is first external entry - show splash
      setShowSplash(true);
      setIsFirstLoad(true);
    } else {
      // Either seen splash already or internal navigation - skip splash
      setShowSplash(false);
      setIsFirstLoad(false);
    }

    // Mark as internal navigation for subsequent navigation within the session
    sessionStorage.setItem('is-internal-navigation', 'true');
  }, [location.pathname]);

  const handleSplashComplete = () => {
    setShowSplash(false);
    setIsFirstLoad(false);
    // Mark splash as seen for this session
    sessionStorage.setItem('has-seen-splash', 'true');
  };

  if (showSplash && isFirstLoad) {
    return (
      <>
        {/* Preload the page content in the background */}
        <div className="opacity-0 pointer-events-none absolute">
          {children}
        </div>
        <SplashScreen onComplete={handleSplashComplete} />
      </>
    );
  }

  return <>{children}</>;
}