import { supabase } from "@/integrations/supabase/client";

// Define compatible Profile type that matches the actual usage
export interface ProfileCompat {
  id: string;
  role?: string;
  is_hotel_owner?: boolean;
}

/**
 * Checks if current user is in Lovable development environment
 */
export const isLovableDevelopmentMode = (): boolean => {
  const hostname = window.location.hostname;
  
  // Only grant development bypass for actual Lovable development domains
  const isLovableEnv = import.meta.env.DEV || 
                       hostname.includes('lovable.app') || 
                       hostname.includes('lovable.dev') ||
                       hostname.includes('lovableproject.com') ||
                       hostname === 'localhost' ||
                       hostname === '127.0.0.1';
  
  // IMPORTANT: Do NOT grant development bypass for production domain
  const isProductionDomain = hostname === 'hotel-living.com' || 
                            hostname === 'www.hotel-living.com';
  
  if (isProductionDomain) {
    console.log('isLovableDevelopmentMode: Production domain detected, NO development bypass');
    return false;
  }
  
  if (isLovableEnv) {
    console.log('isLovableDevelopmentMode: Lovable environment detected, granting unrestricted access');
    return true;
  }
  
  return false;
};

/**
 * Checks if current user is a developer account in Lovable environment
 */
export const isDeveloperAccount = (userEmail: string | null): boolean => {
  return isLovableDevelopmentMode();
};

/**
 * Checks if current environment is development or user has admin privileges
 * This allows unrestricted access for administrators and during development
 */
export const isDevelopmentOrAdmin = async (userEmail?: string): Promise<boolean> => {
  // Check for Lovable development environment first (no authentication needed)
  if (isLovableDevelopmentMode()) {
    console.log('isDevelopmentOrAdmin: Lovable development mode access granted');
    return true;
  }
  
  // Always allow access in development
  if (import.meta.env.DEV) {
    console.log('isDevelopmentOrAdmin: Development mode detected, granting access');
    return true;
  }
  
  try {
    console.log('isDevelopmentOrAdmin: Checking admin role via RPC...');
    // Check if current user has admin role
    const { data: hasAdminRole, error } = await supabase.rpc('has_role', { role_name: 'admin' });
    
    if (error) {
      console.error('isDevelopmentOrAdmin: Error checking admin role:', error);
      console.error('isDevelopmentOrAdmin: Error details:', { 
        message: error.message, 
        details: error.details,
        hint: error.hint,
        code: error.code 
      });
      return false;
    }
    
    console.log('isDevelopmentOrAdmin: Admin role check result:', hasAdminRole);
    return Boolean(hasAdminRole);
  } catch (error) {
    console.error('isDevelopmentOrAdmin: Unexpected error:', error);
    return false;
  }
};

/**
 * Dashboard type to role mapping for access control
 */
export type DashboardType = 'user' | 'hotel' | 'association' | 'promoter' | 'admin';

export const DASHBOARD_ROLE_MAP: Record<DashboardType, string[]> = {
  user: ['user'],
  hotel: ['hotel', 'hotel_owner'],
  association: ['association'],
  promoter: ['promoter'],
  admin: ['admin']
};

/**
 * Validates if a user has access to a specific dashboard type
 */
export const validateDashboardAccess = async (
  profile: ProfileCompat | null,
  dashboardType: DashboardType,
  userEmail?: string
): Promise<boolean> => {
  const isDevOrAdmin = await isDevelopmentOrAdmin(userEmail);
  if (isDevOrAdmin) {
    console.log('validateDashboardAccess: Dev/Admin access granted');
    return true;
  }
  
  if (!profile) {
    console.log('validateDashboardAccess: No profile, denying access');
    return false;
  }
  
  console.log('validateDashboardAccess: Checking access for', { 
    profileRole: profile.role, 
    isHotelOwner: profile.is_hotel_owner, 
    dashboardType 
  });
  
  const allowedRoles = DASHBOARD_ROLE_MAP[dashboardType];
  console.log('validateDashboardAccess: Allowed roles for', dashboardType, ':', allowedRoles);
  
  if (dashboardType === 'hotel') {
    const hasAccess = (
      allowedRoles.includes(profile.role || '') || 
      profile.is_hotel_owner === true
    );
    console.log('validateDashboardAccess: Hotel dashboard access result:', hasAccess);
    return hasAccess;
  }

  const hasAccess = allowedRoles.includes(profile.role || '');
  console.log('validateDashboardAccess: General dashboard access result:', hasAccess);
  return hasAccess;
};

/**
 * Gets the appropriate redirect URL based on user's actual role
 */
export const getRedirectUrlForRole = (profile: ProfileCompat | null): string => {
  if (!profile) return '/';
  
  switch (profile.role) {
    case 'admin':
      return '/panel-admin';
    case 'hotel_owner':
    case 'hotel':
      return '/hotel-dashboard';
    case 'association':
      return '/association-dashboard';
    case 'promoter':
      return '/promoter/dashboard';
    case 'user':
    default:
      return '/user-dashboard';
  }
};

/**
 * Universal security safeguard that redirects unauthorized users to homepage
 * Use this for production security when manual access attempts are made
 */
export const enforceProductionSecurity = async (
  profile: ProfileCompat | null,
  dashboardType: DashboardType,
  userEmail?: string
): Promise<void> => {
  const hasAccess = await validateDashboardAccess(profile, dashboardType, userEmail);
  
  if (!hasAccess) {
    console.log(`Unauthorized access attempt to ${dashboardType} dashboard. Redirecting to homepage.`);
    // Only redirect in production - allow development to continue
    if (!isLovableDevelopmentMode()) {
      window.location.href = '/';
    }
  }
};
