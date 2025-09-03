import React, { useState, useEffect } from 'react';
import { Copy, Hash } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/integrations/supabase/client';

export const TopRightReferralCode: React.FC = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [referralCode, setReferralCode] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReferralCode = async () => {
      if (!user?.id) {
        console.log('TopRightReferralCode: No user ID available');
        setLoading(false);
        return;
      }
      
      console.log('TopRightReferralCode: Fetching referral code for user:', user.id);
      
      try {
        // First check if user is an association by checking their metadata
        const userRole = user.user_metadata?.role || user.app_metadata?.role;
        console.log('TopRightReferralCode: User role:', userRole);
        
        let referralCodeData = null;
        
        // If user is an association, check associations table
        if (userRole === 'association') {
          console.log('TopRightReferralCode: Fetching from associations table');
          try {
            const { data: associationData, error: associationError } = await supabase
              .from('associations')
              .select('referral_code')
              .eq('user_id', user.id)
              .maybeSingle();
            
            if (associationError) {
              // Silently handle permissions errors to avoid console spam
              if (associationError.code !== 'RLS_POLICY_VIOLATION' && associationError.code !== 'PGRST301') {
                console.error('TopRightReferralCode: Association database error:', associationError);
              }
            } else if (associationData?.referral_code) {
              referralCodeData = associationData.referral_code;
              console.log('TopRightReferralCode: Association referral code found:', referralCodeData);
            }
          } catch (associationError) {
            // Silently handle network/permission errors
            console.log('TopRightReferralCode: Association query failed, continuing to profiles');
          }
        }
        
        // If no code found in associations table or not an association, check profiles table
        if (!referralCodeData) {
          console.log('TopRightReferralCode: Fetching from profiles table');
          try {
            const { data: profileData, error: profileError } = await supabase
              .from('profiles')
              .select('referral_code')
              .eq('id', user.id)
              .maybeSingle();
            
            if (profileError) {
              // Silently handle permissions errors to avoid console spam
              if (profileError.code !== 'RLS_POLICY_VIOLATION' && profileError.code !== 'PGRST301') {
                console.error('TopRightReferralCode: Profile database error:', profileError);
              }
            } else if (profileData?.referral_code) {
              referralCodeData = profileData.referral_code;
              console.log('TopRightReferralCode: Profile referral code found:', referralCodeData);
            }
          } catch (profileError) {
            // Silently handle network/permission errors
            console.log('TopRightReferralCode: Profile query failed');
          }
        }
        
        if (referralCodeData) {
          setReferralCode(referralCodeData);
        } else {
          console.log('TopRightReferralCode: No referral code found in any table');
        }
      } catch (error) {
        console.error('TopRightReferralCode: Error fetching referral code:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReferralCode();
  }, [user?.id, user?.user_metadata?.role, user?.app_metadata?.role]);

  const copyToClipboard = () => {
    if (!referralCode) return;
    
    navigator.clipboard.writeText(referralCode);
    toast({
      title: 'Referral code copied!',
      duration: 2000,
    });
  };

  if (loading) {
    return (
      <div className="bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-white/20">
        <div className="flex items-center gap-2 sm:gap-3">
          <Hash className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
          <span className="text-sm sm:text-lg text-muted-foreground font-semibold">Code:</span>
          <span className="font-mono text-lg sm:text-xl font-bold text-foreground">Loading...</span>
        </div>
      </div>
    );
  }

  if (!referralCode) {
    return (
      <div className="bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-white/20">
        <div className="flex items-center gap-2 sm:gap-3">
          <Hash className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
          <span className="text-sm sm:text-lg text-muted-foreground font-semibold">Code:</span>
          <span className="font-mono text-lg sm:text-xl font-bold text-foreground">N/A</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-white/20">
      <div className="flex items-center gap-2 sm:gap-3">
        <Hash className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
        <span className="text-sm sm:text-lg text-muted-foreground font-semibold">Code:</span>
        <span className="font-mono text-lg sm:text-xl font-bold text-foreground">{referralCode}</span>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-2 py-1 sm:px-3 sm:py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm sm:text-lg transition-colors ml-1 sm:ml-2"
          title="Copy referral code"
        >
          <Copy className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    </div>
  );
};