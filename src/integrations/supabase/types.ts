export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      activities: {
        Row: {
          category: string | null
          created_at: string
          id: string
          level: number
          name: string
          parent_id: string | null
          sort_order: number | null
        }
        Insert: {
          category?: string | null
          created_at?: string
          id?: string
          level?: number
          name: string
          parent_id?: string | null
          sort_order?: number | null
        }
        Update: {
          category?: string | null
          created_at?: string
          id?: string
          level?: number
          name?: string
          parent_id?: string | null
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "activities_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_logs: {
        Row: {
          action: string
          admin_id: string
          created_at: string
          details: Json | null
          id: string
        }
        Insert: {
          action: string
          admin_id: string
          created_at?: string
          details?: Json | null
          id?: string
        }
        Update: {
          action?: string
          admin_id?: string
          created_at?: string
          details?: Json | null
          id?: string
        }
        Relationships: []
      }
      admin_messages: {
        Row: {
          created_at: string
          hotel_id: string | null
          id: string
          message: string
          status: string | null
          subject: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          hotel_id?: string | null
          id?: string
          message: string
          status?: string | null
          subject?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          hotel_id?: string | null
          id?: string
          message?: string
          status?: string | null
          subject?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_messages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_messages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_detailed_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_messages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_messages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_messages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_with_filters_view"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_notification_events: {
        Row: {
          created_at: string
          event: string
          id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          event: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          event?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      admin_users: {
        Row: {
          created_at: string
          id: string
        }
        Insert: {
          created_at?: string
          id: string
        }
        Update: {
          created_at?: string
          id?: string
        }
        Relationships: []
      }
      advertising_requests: {
        Row: {
          available_months: string[] | null
          contact_email: string
          contact_name: string
          created_at: string | null
          id: string
          terms_accepted: boolean
          user_id: string | null
        }
        Insert: {
          available_months?: string[] | null
          contact_email: string
          contact_name: string
          created_at?: string | null
          id?: string
          terms_accepted?: boolean
          user_id?: string | null
        }
        Update: {
          available_months?: string[] | null
          contact_email?: string
          contact_name?: string
          created_at?: string | null
          id?: string
          terms_accepted?: boolean
          user_id?: string | null
        }
        Relationships: []
      }
      agent_hotels: {
        Row: {
          agent_id: string
          contacted_date: string
          country: string
          created_at: string | null
          hotel_email: string
          hotel_name: string
          id: string
          registered_date: string | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          agent_id: string
          contacted_date: string
          country: string
          created_at?: string | null
          hotel_email: string
          hotel_name: string
          id?: string
          registered_date?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          agent_id?: string
          contacted_date?: string
          country?: string
          created_at?: string | null
          hotel_email?: string
          hotel_name?: string
          id?: string
          registered_date?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agent_hotels_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
        ]
      }
      agents: {
        Row: {
          agent_code: string
          bank_account: string
          created_at: string | null
          email: string
          full_name: string
          id: string
          is_active: boolean | null
          referral_code: string | null
          total_earned: number | null
          total_paid: number | null
          total_pending: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          agent_code: string
          bank_account: string
          created_at?: string | null
          email: string
          full_name: string
          id?: string
          is_active?: boolean | null
          referral_code?: string | null
          total_earned?: number | null
          total_paid?: number | null
          total_pending?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          agent_code?: string
          bank_account?: string
          created_at?: string | null
          email?: string
          full_name?: string
          id?: string
          is_active?: boolean | null
          referral_code?: string | null
          total_earned?: number | null
          total_paid?: number | null
          total_pending?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ambassadors: {
        Row: {
          ambassador_code: string
          country: string | null
          created_at: string | null
          email: string
          full_name: string
          id: string
          is_active: boolean | null
          region: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          ambassador_code: string
          country?: string | null
          created_at?: string | null
          email: string
          full_name: string
          id?: string
          is_active?: boolean | null
          region?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          ambassador_code?: string
          country?: string | null
          created_at?: string | null
          email?: string
          full_name?: string
          id?: string
          is_active?: boolean | null
          region?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      api_usage_tracking: {
        Row: {
          created_at: string
          hour_key: string
          id: string
          requests_count: number
          service: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          hour_key: string
          id?: string
          requests_count?: number
          service: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          hour_key?: string
          id?: string
          requests_count?: number
          service?: string
          updated_at?: string
        }
        Relationships: []
      }
      associations: {
        Row: {
          association_code: string | null
          association_name: string
          country: string
          created_at: string
          email: string
          id: string
          referral_code: string | null
          responsible_person: string
          status: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          association_code?: string | null
          association_name: string
          country: string
          created_at?: string
          email: string
          id?: string
          referral_code?: string | null
          responsible_person: string
          status?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          association_code?: string | null
          association_name?: string
          country?: string
          created_at?: string
          email?: string
          id?: string
          referral_code?: string | null
          responsible_person?: string
          status?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      availability_packages: {
        Row: {
          available_rooms: number
          base_price_usd: number
          created_at: string
          current_price_usd: number
          duration_days: number
          end_date: string
          hotel_id: string
          id: string
          meal_plan: string | null
          occupancy_mode: string
          room_type: string | null
          start_date: string
          total_rooms: number
          updated_at: string
        }
        Insert: {
          available_rooms: number
          base_price_usd: number
          created_at?: string
          current_price_usd: number
          duration_days: number
          end_date: string
          hotel_id: string
          id?: string
          meal_plan?: string | null
          occupancy_mode: string
          room_type?: string | null
          start_date: string
          total_rooms: number
          updated_at?: string
        }
        Update: {
          available_rooms?: number
          base_price_usd?: number
          created_at?: string
          current_price_usd?: number
          duration_days?: number
          end_date?: string
          hotel_id?: string
          id?: string
          meal_plan?: string | null
          occupancy_mode?: string
          room_type?: string | null
          start_date?: string
          total_rooms?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "availability_packages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "availability_packages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_detailed_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "availability_packages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "availability_packages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "availability_packages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_with_filters_view"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_commissions: {
        Row: {
          amount_usd: number
          booking_id: string
          created_at: string
          hotel_id: string
          id: string
          percentage: number
          referral_id: string
          referral_type: string
          status: string
          updated_at: string
        }
        Insert: {
          amount_usd: number
          booking_id: string
          created_at?: string
          hotel_id: string
          id?: string
          percentage: number
          referral_id: string
          referral_type: string
          status?: string
          updated_at?: string
        }
        Update: {
          amount_usd?: number
          booking_id?: string
          created_at?: string
          hotel_id?: string
          id?: string
          percentage?: number
          referral_id?: string
          referral_type?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_commissions_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: true
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_commissions_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_commissions_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_detailed_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_commissions_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_commissions_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_commissions_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_with_filters_view"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          check_in: string
          check_out: string
          commission_source_id: string | null
          commission_source_type: string | null
          created_at: string
          guest_count: number
          hotel_id: string | null
          id: string
          package_id: string | null
          payment_status: string | null
          payment_timestamp: string | null
          referral_code_used: string | null
          status: string | null
          stripe_session_id: string | null
          total_price: number
          updated_at: string
          user_id: string | null
        }
        Insert: {
          check_in: string
          check_out: string
          commission_source_id?: string | null
          commission_source_type?: string | null
          created_at?: string
          guest_count?: number
          hotel_id?: string | null
          id?: string
          package_id?: string | null
          payment_status?: string | null
          payment_timestamp?: string | null
          referral_code_used?: string | null
          status?: string | null
          stripe_session_id?: string | null
          total_price: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          check_in?: string
          check_out?: string
          commission_source_id?: string | null
          commission_source_type?: string | null
          created_at?: string
          guest_count?: number
          hotel_id?: string | null
          id?: string
          package_id?: string | null
          payment_status?: string | null
          payment_timestamp?: string | null
          referral_code_used?: string | null
          status?: string | null
          stripe_session_id?: string | null
          total_price?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_detailed_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_with_filters_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "availability_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "availability_packages_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      "DIAGRAM HOTEL-LIVING": {
        Row: {
          created_at: string
          id: number
        }
        Insert: {
          created_at?: string
          id?: number
        }
        Update: {
          created_at?: string
          id?: number
        }
        Relationships: []
      }
      failed_notifications: {
        Row: {
          created_at: string
          error_code: string | null
          error_message: string | null
          id: string
          notification_type: string
          payload: Json | null
          retry_count: number | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          id?: string
          notification_type: string
          payload?: Json | null
          retry_count?: number | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          id?: string
          notification_type?: string
          payload?: Json | null
          retry_count?: number | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string
          hotel_id: string
          id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          hotel_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          hotel_id?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      filter_value_mappings: {
        Row: {
          category: string
          created_at: string
          english_value: string
          id: string
          is_active: boolean
          portuguese_value: string | null
          romanian_value: string | null
          spanish_value: string
          updated_at: string
        }
        Insert: {
          category: string
          created_at?: string
          english_value: string
          id?: string
          is_active?: boolean
          portuguese_value?: string | null
          romanian_value?: string | null
          spanish_value: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          english_value?: string
          id?: string
          is_active?: boolean
          portuguese_value?: string | null
          romanian_value?: string | null
          spanish_value?: string
          updated_at?: string
        }
        Relationships: []
      }
      filters: {
        Row: {
          category: string
          created_at: string | null
          id: string
          is_active: boolean
          last_sync_at: string | null
          source_type: string
          value: string
        }
        Insert: {
          category: string
          created_at?: string | null
          id?: string
          is_active?: boolean
          last_sync_at?: string | null
          source_type?: string
          value: string
        }
        Update: {
          category?: string
          created_at?: string | null
          id?: string
          is_active?: boolean
          last_sync_at?: string | null
          source_type?: string
          value?: string
        }
        Relationships: []
      }
      hotel_activities: {
        Row: {
          activity_id: string | null
          created_at: string
          hotel_id: string | null
          id: string
        }
        Insert: {
          activity_id?: string | null
          created_at?: string
          hotel_id?: string | null
          id?: string
        }
        Update: {
          activity_id?: string | null
          created_at?: string
          hotel_id?: string | null
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hotel_activities_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_activities_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_activities_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_detailed_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_activities_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_activities_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_activities_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_with_filters_view"
            referencedColumns: ["id"]
          },
        ]
      }
      hotel_availability: {
        Row: {
          availability_date: string
          availability_month: string
          availability_year: number
          created_at: string | null
          hotel_id: string | null
          id: string
          is_full_month: boolean | null
          preferred_weekday: string
          updated_at: string | null
        }
        Insert: {
          availability_date: string
          availability_month: string
          availability_year: number
          created_at?: string | null
          hotel_id?: string | null
          id?: string
          is_full_month?: boolean | null
          preferred_weekday?: string
          updated_at?: string | null
        }
        Update: {
          availability_date?: string
          availability_month?: string
          availability_year?: number
          created_at?: string | null
          hotel_id?: string | null
          id?: string
          is_full_month?: boolean | null
          preferred_weekday?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hotel_availability_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_availability_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_detailed_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_availability_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_availability_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_availability_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_with_filters_view"
            referencedColumns: ["id"]
          },
        ]
      }
      hotel_images: {
        Row: {
          created_at: string
          hotel_id: string | null
          id: string
          image_url: string
          is_main: boolean | null
        }
        Insert: {
          created_at?: string
          hotel_id?: string | null
          id?: string
          image_url: string
          is_main?: boolean | null
        }
        Update: {
          created_at?: string
          hotel_id?: string | null
          id?: string
          image_url?: string
          is_main?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "hotel_images_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_images_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_detailed_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_images_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_images_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_images_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_with_filters_view"
            referencedColumns: ["id"]
          },
        ]
      }
      hotel_referrals: {
        Row: {
          additional_info: string | null
          city: string | null
          contact_email: string
          contact_name: string
          contact_phone: string | null
          created_at: string | null
          hotel_name: string
          id: string
          user_id: string | null
        }
        Insert: {
          additional_info?: string | null
          city?: string | null
          contact_email: string
          contact_name: string
          contact_phone?: string | null
          created_at?: string | null
          hotel_name: string
          id?: string
          user_id?: string | null
        }
        Update: {
          additional_info?: string | null
          city?: string | null
          contact_email?: string
          contact_name?: string
          contact_phone?: string | null
          created_at?: string | null
          hotel_name?: string
          id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      hotel_referrals_submissions: {
        Row: {
          bank_country: string
          bank_name: string
          created_at: string
          full_name: string
          hotels: Json
          iban_account: string
          id: string
          status: string
          swift_bic: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          bank_country: string
          bank_name: string
          created_at?: string
          full_name: string
          hotels?: Json
          iban_account: string
          id?: string
          status?: string
          swift_bic?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          bank_country?: string
          bank_name?: string
          created_at?: string
          full_name?: string
          hotels?: Json
          iban_account?: string
          id?: string
          status?: string
          swift_bic?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      hotel_themes: {
        Row: {
          hotel_id: string | null
          id: string
          theme_id: string | null
        }
        Insert: {
          hotel_id?: string | null
          id?: string
          theme_id?: string | null
        }
        Update: {
          hotel_id?: string | null
          id?: string
          theme_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hotel_themes_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_themes_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_detailed_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_themes_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_themes_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_themes_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_with_filters_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_themes_theme_id_fkey"
            columns: ["theme_id"]
            isOneToOne: false
            referencedRelation: "themes"
            referencedColumns: ["id"]
          },
        ]
      }
      hotel_translations: {
        Row: {
          auto_generated: boolean
          created_at: string
          hotel_id: string
          id: string
          language_code: string
          translated_atmosphere: string | null
          translated_description: string | null
          translated_ideal_guests: string | null
          translated_name: string | null
          translated_perfect_location: string | null
          translation_status: string
          updated_at: string
        }
        Insert: {
          auto_generated?: boolean
          created_at?: string
          hotel_id: string
          id?: string
          language_code: string
          translated_atmosphere?: string | null
          translated_description?: string | null
          translated_ideal_guests?: string | null
          translated_name?: string | null
          translated_perfect_location?: string | null
          translation_status?: string
          updated_at?: string
        }
        Update: {
          auto_generated?: boolean
          created_at?: string
          hotel_id?: string
          id?: string
          language_code?: string
          translated_atmosphere?: string | null
          translated_description?: string | null
          translated_ideal_guests?: string | null
          translated_name?: string | null
          translated_perfect_location?: string | null
          translation_status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hotel_translations_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_translations_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_detailed_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_translations_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_translations_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hotel_translations_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_with_filters_view"
            referencedColumns: ["id"]
          },
        ]
      }
      hotels: {
        Row: {
          address: string | null
          allow_stay_extensions: boolean | null
          atmosphere_description: string | null
          available_months: string[] | null
          banking_info: Json | null
          category: number | null
          check_in_weekday: string | null
          city: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          contact_website: string | null
          country: string | null
          created_at: string
          description: string | null
          enable_price_increase: boolean | null
          external_laundry_available: boolean | null
          faqs: Json[] | null
          features_hotel: Json | null
          features_room: Json | null
          id: string
          ideal_guests_description: string | null
          is_featured: boolean | null
          last_modified_by: string | null
          laundry_service: Json | null
          main_image_url: string | null
          meal_plans: string[] | null
          meals_offered: string[] | null
          name: string
          owner_id: string | null
          pending_changes: Json | null
          perfect_location: string | null
          postal_code: string | null
          price_increase_cap: number | null
          price_increase_pct: number
          price_per_month: number | null
          pricingmatrix: Json | null
          property_style: string | null
          property_type: string | null
          rates: Json | null
          rating: number | null
          referral_code: string | null
          referred_by: string | null
          room_description: string | null
          round_step: number
          source_origin: string | null
          state: string | null
          status: string | null
          stay_lengths: number[] | null
          terms: string | null
          total_rooms: number | null
          updated_at: string
          weekly_laundry_included: boolean | null
        }
        Insert: {
          address?: string | null
          allow_stay_extensions?: boolean | null
          atmosphere_description?: string | null
          available_months?: string[] | null
          banking_info?: Json | null
          category?: number | null
          check_in_weekday?: string | null
          city?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          contact_website?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          enable_price_increase?: boolean | null
          external_laundry_available?: boolean | null
          faqs?: Json[] | null
          features_hotel?: Json | null
          features_room?: Json | null
          id?: string
          ideal_guests_description?: string | null
          is_featured?: boolean | null
          last_modified_by?: string | null
          laundry_service?: Json | null
          main_image_url?: string | null
          meal_plans?: string[] | null
          meals_offered?: string[] | null
          name: string
          owner_id?: string | null
          pending_changes?: Json | null
          perfect_location?: string | null
          postal_code?: string | null
          price_increase_cap?: number | null
          price_increase_pct?: number
          price_per_month?: number | null
          pricingmatrix?: Json | null
          property_style?: string | null
          property_type?: string | null
          rates?: Json | null
          rating?: number | null
          referral_code?: string | null
          referred_by?: string | null
          room_description?: string | null
          round_step?: number
          source_origin?: string | null
          state?: string | null
          status?: string | null
          stay_lengths?: number[] | null
          terms?: string | null
          total_rooms?: number | null
          updated_at?: string
          weekly_laundry_included?: boolean | null
        }
        Update: {
          address?: string | null
          allow_stay_extensions?: boolean | null
          atmosphere_description?: string | null
          available_months?: string[] | null
          banking_info?: Json | null
          category?: number | null
          check_in_weekday?: string | null
          city?: string | null
          contact_email?: string | null
          contact_name?: string | null
          contact_phone?: string | null
          contact_website?: string | null
          country?: string | null
          created_at?: string
          description?: string | null
          enable_price_increase?: boolean | null
          external_laundry_available?: boolean | null
          faqs?: Json[] | null
          features_hotel?: Json | null
          features_room?: Json | null
          id?: string
          ideal_guests_description?: string | null
          is_featured?: boolean | null
          last_modified_by?: string | null
          laundry_service?: Json | null
          main_image_url?: string | null
          meal_plans?: string[] | null
          meals_offered?: string[] | null
          name?: string
          owner_id?: string | null
          pending_changes?: Json | null
          perfect_location?: string | null
          postal_code?: string | null
          price_increase_cap?: number | null
          price_increase_pct?: number
          price_per_month?: number | null
          pricingmatrix?: Json | null
          property_style?: string | null
          property_type?: string | null
          rates?: Json | null
          rating?: number | null
          referral_code?: string | null
          referred_by?: string | null
          room_description?: string | null
          round_step?: number
          source_origin?: string | null
          state?: string | null
          status?: string | null
          stay_lengths?: number[] | null
          terms?: string | null
          total_rooms?: number | null
          updated_at?: string
          weekly_laundry_included?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "hotels_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      idempotency_keys: {
        Row: {
          body_hash: string | null
          created_at: string
          expires_at: string
          id: string
          key: string
          method: string
          path: string
          response: Json | null
          status: string
          user_id: string
        }
        Insert: {
          body_hash?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          key: string
          method: string
          path: string
          response?: Json | null
          status?: string
          user_id: string
        }
        Update: {
          body_hash?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          key?: string
          method?: string
          path?: string
          response?: Json | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      integrity_test_logs: {
        Row: {
          details: Json | null
          executed_at: string | null
          executed_by: string | null
          execution_time_ms: number | null
          id: string
          status: string
          test_case: string
          test_suite: string
        }
        Insert: {
          details?: Json | null
          executed_at?: string | null
          executed_by?: string | null
          execution_time_ms?: number | null
          id?: string
          status: string
          test_case: string
          test_suite: string
        }
        Update: {
          details?: Json | null
          executed_at?: string | null
          executed_by?: string | null
          execution_time_ms?: number | null
          id?: string
          status?: string
          test_case?: string
          test_suite?: string
        }
        Relationships: []
      }
      join_us_files: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          file_size: number
          file_type: string
          id: string
          submission_id: string
        }
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          file_size: number
          file_type: string
          id?: string
          submission_id: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          file_size?: number
          file_type?: string
          id?: string
          submission_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "join_us_files_submission_id_fkey"
            columns: ["submission_id"]
            isOneToOne: false
            referencedRelation: "join_us_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      join_us_submissions: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          recipient_email: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          recipient_email?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          recipient_email?: string | null
        }
        Relationships: []
      }
      leader_invitations: {
        Row: {
          created_at: string
          id: string
          invited_user_id: string | null
          leader_id: string
          status: string
        }
        Insert: {
          created_at?: string
          id?: string
          invited_user_id?: string | null
          leader_id: string
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          invited_user_id?: string | null
          leader_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "leader_invitations_leader_id_fkey"
            columns: ["leader_id"]
            isOneToOne: false
            referencedRelation: "leaders"
            referencedColumns: ["id"]
          },
        ]
      }
      leaders: {
        Row: {
          created_at: string
          id: string
          referral_code: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          referral_code: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          referral_code?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notification_logs: {
        Row: {
          created_at: string
          details: string | null
          id: string
          notification_type: string
          recipient_email: string
          status: string
          submission_id: string
        }
        Insert: {
          created_at?: string
          details?: string | null
          id?: string
          notification_type: string
          recipient_email: string
          status: string
          submission_id: string
        }
        Update: {
          created_at?: string
          details?: string | null
          id?: string
          notification_type?: string
          recipient_email?: string
          status?: string
          submission_id?: string
        }
        Relationships: []
      }
      password_reset_tokens: {
        Row: {
          created_at: string
          email: string
          expires_at: string
          id: string
          token: string
          used_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          email: string
          expires_at: string
          id?: string
          token: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          token?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          payment_date: string
          payment_method: string | null
          reference_number: string | null
          role_id: string
          role_type: string
          total_paid: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          payment_date: string
          payment_method?: string | null
          reference_number?: string | null
          role_id: string
          role_type: string
          total_paid?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          payment_date?: string
          payment_method?: string | null
          reference_number?: string | null
          role_id?: string
          role_type?: string
          total_paid?: number
          updated_at?: string
        }
        Relationships: []
      }
      pdf_form_submissions: {
        Row: {
          activities: string[] | null
          address: string | null
          atmosphere: string | null
          availability_packages: Json | null
          check_in_day: string | null
          city: string | null
          classification: number | null
          client_affinities: string[] | null
          contact_email: string | null
          contact_phone: string | null
          country: string | null
          created_at: string
          hotel_description: string | null
          hotel_features: string[] | null
          hotel_name: string
          id: string
          ideal_guests: string | null
          language_code: string | null
          laundry_service: string | null
          meal_plan: string | null
          perfect_location: string | null
          postal_code: string | null
          pricing_matrix: Json | null
          processed_hotel_id: string | null
          property_style: string | null
          property_type: string | null
          room_description: string | null
          room_features: string[] | null
          signature_date: string | null
          signature_name: string | null
          signature_position: string | null
          status: string | null
          stay_lengths: number[] | null
          submission_method: string | null
          terms_accepted: boolean | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          activities?: string[] | null
          address?: string | null
          atmosphere?: string | null
          availability_packages?: Json | null
          check_in_day?: string | null
          city?: string | null
          classification?: number | null
          client_affinities?: string[] | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          hotel_description?: string | null
          hotel_features?: string[] | null
          hotel_name: string
          id?: string
          ideal_guests?: string | null
          language_code?: string | null
          laundry_service?: string | null
          meal_plan?: string | null
          perfect_location?: string | null
          postal_code?: string | null
          pricing_matrix?: Json | null
          processed_hotel_id?: string | null
          property_style?: string | null
          property_type?: string | null
          room_description?: string | null
          room_features?: string[] | null
          signature_date?: string | null
          signature_name?: string | null
          signature_position?: string | null
          status?: string | null
          stay_lengths?: number[] | null
          submission_method?: string | null
          terms_accepted?: boolean | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          activities?: string[] | null
          address?: string | null
          atmosphere?: string | null
          availability_packages?: Json | null
          check_in_day?: string | null
          city?: string | null
          classification?: number | null
          client_affinities?: string[] | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          hotel_description?: string | null
          hotel_features?: string[] | null
          hotel_name?: string
          id?: string
          ideal_guests?: string | null
          language_code?: string | null
          laundry_service?: string | null
          meal_plan?: string | null
          perfect_location?: string | null
          postal_code?: string | null
          pricing_matrix?: Json | null
          processed_hotel_id?: string | null
          property_style?: string | null
          property_type?: string | null
          room_description?: string | null
          room_features?: string[] | null
          signature_date?: string | null
          signature_name?: string | null
          signature_position?: string | null
          status?: string | null
          stay_lengths?: number[] | null
          submission_method?: string | null
          terms_accepted?: boolean | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "pdf_form_submissions_processed_hotel_id_fkey"
            columns: ["processed_hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pdf_form_submissions_processed_hotel_id_fkey"
            columns: ["processed_hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_detailed_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pdf_form_submissions_processed_hotel_id_fkey"
            columns: ["processed_hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pdf_form_submissions_processed_hotel_id_fkey"
            columns: ["processed_hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pdf_form_submissions_processed_hotel_id_fkey"
            columns: ["processed_hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_with_filters_view"
            referencedColumns: ["id"]
          },
        ]
      }
      price_caps: {
        Row: {
          category: number
          created_at: string
          duration_days: number
          max_price_usd: number
          room_type: string
          updated_at: string
        }
        Insert: {
          category: number
          created_at?: string
          duration_days: number
          max_price_usd: number
          room_type: string
          updated_at?: string
        }
        Update: {
          category?: number
          created_at?: string
          duration_days?: number
          max_price_usd?: number
          room_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          admin_note: string | null
          avatar_url: string | null
          created_at: string
          email_verified: boolean
          first_name: string | null
          id: string
          is_active: boolean | null
          is_hotel_owner: boolean | null
          last_name: string | null
          phone: string | null
          preferred_language: string | null
          referral_code: string | null
          role: string | null
          updated_at: string
        }
        Insert: {
          admin_note?: string | null
          avatar_url?: string | null
          created_at?: string
          email_verified?: boolean
          first_name?: string | null
          id: string
          is_active?: boolean | null
          is_hotel_owner?: boolean | null
          last_name?: string | null
          phone?: string | null
          preferred_language?: string | null
          referral_code?: string | null
          role?: string | null
          updated_at?: string
        }
        Update: {
          admin_note?: string | null
          avatar_url?: string | null
          created_at?: string
          email_verified?: boolean
          first_name?: string | null
          id?: string
          is_active?: boolean | null
          is_hotel_owner?: boolean | null
          last_name?: string | null
          phone?: string | null
          preferred_language?: string | null
          referral_code?: string | null
          role?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      rate_limit_violations: {
        Row: {
          created_at: string
          endpoint: string
          id: string
          ip_address: string
          last_violation: string
          user_id: string | null
          violation_count: number
          window_start: string
        }
        Insert: {
          created_at?: string
          endpoint: string
          id?: string
          ip_address: string
          last_violation?: string
          user_id?: string | null
          violation_count?: number
          window_start: string
        }
        Update: {
          created_at?: string
          endpoint?: string
          id?: string
          ip_address?: string
          last_violation?: string
          user_id?: string | null
          violation_count?: number
          window_start?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          action_type: string
          attempt_count: number | null
          created_at: string | null
          first_attempt: string | null
          id: string
          identifier: string
          last_attempt: string | null
        }
        Insert: {
          action_type: string
          attempt_count?: number | null
          created_at?: string | null
          first_attempt?: string | null
          id?: string
          identifier: string
          last_attempt?: string | null
        }
        Update: {
          action_type?: string
          attempt_count?: number | null
          created_at?: string | null
          first_attempt?: string | null
          id?: string
          identifier?: string
          last_attempt?: string | null
        }
        Relationships: []
      }
      reviews: {
        Row: {
          admin_note: string | null
          comment: string | null
          created_at: string
          hotel_id: string | null
          id: string
          is_flagged: boolean | null
          is_hidden: boolean | null
          is_notified: boolean | null
          rating: number
          response_text: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          admin_note?: string | null
          comment?: string | null
          created_at?: string
          hotel_id?: string | null
          id?: string
          is_flagged?: boolean | null
          is_hidden?: boolean | null
          is_notified?: boolean | null
          rating: number
          response_text?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          admin_note?: string | null
          comment?: string | null
          created_at?: string
          hotel_id?: string | null
          id?: string
          is_flagged?: boolean | null
          is_hidden?: boolean | null
          is_notified?: boolean | null
          rating?: number
          response_text?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reviews_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_detailed_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_with_filters_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      security_alerts: {
        Row: {
          alert_type: string
          created_at: string
          description: string
          id: string
          ip_address: string | null
          metadata: Json | null
          resolved: boolean
          resolved_at: string | null
          resolved_by: string | null
          severity: string
          user_id: string | null
        }
        Insert: {
          alert_type: string
          created_at?: string
          description: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          resolved?: boolean
          resolved_at?: string | null
          resolved_by?: string | null
          severity: string
          user_id?: string | null
        }
        Update: {
          alert_type?: string
          created_at?: string
          description?: string
          id?: string
          ip_address?: string | null
          metadata?: Json | null
          resolved?: boolean
          resolved_at?: string | null
          resolved_by?: string | null
          severity?: string
          user_id?: string | null
        }
        Relationships: []
      }
      security_audit_logs: {
        Row: {
          endpoint: string
          id: string
          ip_address: string | null
          method: string
          operation_type: string
          request_size: number | null
          response_code: number
          response_time_ms: number
          sensitive_data_accessed: boolean
          timestamp: string
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          endpoint: string
          id?: string
          ip_address?: string | null
          method: string
          operation_type?: string
          request_size?: number | null
          response_code: number
          response_time_ms: number
          sensitive_data_accessed?: boolean
          timestamp?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          endpoint?: string
          id?: string
          ip_address?: string | null
          method?: string
          operation_type?: string
          request_size?: number | null
          response_code?: number
          response_time_ms?: number
          sensitive_data_accessed?: boolean
          timestamp?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      theme_translations: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          locale: string
          name: string
          theme_id: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          locale: string
          name: string
          theme_id?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          locale?: string
          name?: string
          theme_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "theme_translations_theme_id_fkey"
            columns: ["theme_id"]
            isOneToOne: false
            referencedRelation: "themes"
            referencedColumns: ["id"]
          },
        ]
      }
      themes: {
        Row: {
          category: string | null
          created_at: string
          description: string | null
          id: string
          level: number
          name: string
          parent_id: string | null
          sort_order: number | null
        }
        Insert: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          level?: number
          name: string
          parent_id?: string | null
          sort_order?: number | null
        }
        Update: {
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          level?: number
          name?: string
          parent_id?: string | null
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "themes_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "themes"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notifications: {
        Row: {
          created_at: string | null
          hotel_id: string
          id: string
          is_active: boolean | null
          type: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          hotel_id: string
          id?: string
          is_active?: boolean | null
          type: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          hotel_id?: string
          id?: string
          is_active?: boolean | null
          type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          created_at: string | null
          favorite_themes: string[] | null
          id: string
          language_preferences: string[] | null
          notification_bookings: boolean | null
          notification_messages: boolean | null
          notification_promotions: boolean | null
          preferred_countries: string[] | null
          price_range_max: number | null
          price_range_min: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          favorite_themes?: string[] | null
          id?: string
          language_preferences?: string[] | null
          notification_bookings?: boolean | null
          notification_messages?: boolean | null
          notification_promotions?: boolean | null
          preferred_countries?: string[] | null
          price_range_max?: number | null
          price_range_min?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          favorite_themes?: string[] | null
          id?: string
          language_preferences?: string[] | null
          notification_bookings?: boolean | null
          notification_messages?: boolean | null
          notification_promotions?: boolean | null
          preferred_countries?: string[] | null
          price_range_max?: number | null
          price_range_min?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_reports: {
        Row: {
          created_at: string | null
          hotel_id: string
          id: string
          reason: string
          reported_user_id: string
          status: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          hotel_id: string
          id?: string
          reason: string
          reported_user_id: string
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          hotel_id?: string
          id?: string
          reason?: string
          reported_user_id?: string
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_user_reports_hotel"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_user_reports_hotel"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_detailed_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_user_reports_hotel"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_user_reports_hotel"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_user_reports_hotel"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_with_filters_view"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          email: string | null
          id: string | null
          role: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          email?: string | null
          id?: string | null
          role: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          email?: string | null
          id?: string | null
          role?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      availability_packages_public_view: {
        Row: {
          available_rooms: number | null
          base_price_usd: number | null
          created_at: string | null
          current_price_usd: number | null
          duration_days: number | null
          end_date: string | null
          hotel_id: string | null
          id: string | null
          meal_plan: string | null
          occupancy_mode: string | null
          room_type: string | null
          start_date: string | null
          total_rooms: number | null
          updated_at: string | null
        }
        Insert: {
          available_rooms?: number | null
          base_price_usd?: number | null
          created_at?: string | null
          current_price_usd?: number | null
          duration_days?: number | null
          end_date?: string | null
          hotel_id?: string | null
          id?: string | null
          meal_plan?: string | null
          occupancy_mode?: string | null
          room_type?: string | null
          start_date?: string | null
          total_rooms?: number | null
          updated_at?: string | null
        }
        Update: {
          available_rooms?: number | null
          base_price_usd?: number | null
          created_at?: string | null
          current_price_usd?: number | null
          duration_days?: number | null
          end_date?: string | null
          hotel_id?: string | null
          id?: string | null
          meal_plan?: string | null
          occupancy_mode?: string | null
          room_type?: string | null
          start_date?: string | null
          total_rooms?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "availability_packages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "availability_packages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_detailed_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "availability_packages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "availability_packages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_public_view"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "availability_packages_hotel_id_fkey"
            columns: ["hotel_id"]
            isOneToOne: false
            referencedRelation: "hotels_with_filters_view"
            referencedColumns: ["id"]
          },
        ]
      }
      hotels_detailed_view: {
        Row: {
          address: string | null
          allow_stay_extensions: boolean | null
          atmosphere_description: string | null
          available_months: string[] | null
          banking_info: Json | null
          category: number | null
          check_in_weekday: string | null
          city: string | null
          contact_email: string | null
          contact_name: string | null
          contact_phone: string | null
          contact_website: string | null
          country: string | null
          created_at: string | null
          description: string | null
          enable_price_increase: boolean | null
          external_laundry_available: boolean | null
          faqs: Json[] | null
          features_hotel: Json | null
          features_room: Json | null
          hotel_activities: Json | null
          hotel_images: Json | null
          hotel_themes: Json | null
          id: string | null
          ideal_guests_description: string | null
          is_featured: boolean | null
          last_modified_by: string | null
          laundry_service: Json | null
          main_image_url: string | null
          meal_plans: string[] | null
          meals_offered: string[] | null
          name: string | null
          owner_id: string | null
          pending_changes: Json | null
          perfect_location: string | null
          postal_code: string | null
          price_increase_cap: number | null
          price_increase_pct: number | null
          price_per_month: number | null
          pricingmatrix: Json | null
          property_style: string | null
          property_type: string | null
          rates: Json | null
          rating: number | null
          referral_code: string | null
          referred_by: string | null
          room_description: string | null
          round_step: number | null
          source_origin: string | null
          state: string | null
          status: string | null
          stay_lengths: number[] | null
          terms: string | null
          total_rooms: number | null
          updated_at: string | null
          weekly_laundry_included: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "hotels_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      hotels_public: {
        Row: {
          address: string | null
          atmosphere: string | null
          available_months: string[] | null
          average_rating: number | null
          category: number | null
          city: string | null
          country: string | null
          description: string | null
          features_hotel: Json | null
          features_room: Json | null
          hotel_activities: Json | null
          hotel_images: Json | null
          hotel_themes: Json | null
          id: string | null
          ideal_guests: string | null
          is_featured: boolean | null
          main_image_url: string | null
          meal_plans: string[] | null
          name: string | null
          perfect_location: string | null
          price_per_month: number | null
          pricingmatrix: Json | null
          property_type: string | null
          rates: Json | null
          review_count: number | null
          stay_lengths: number[] | null
          style: string | null
        }
        Relationships: []
      }
      hotels_public_view: {
        Row: {
          address: string | null
          atmosphere: string | null
          available_months: string[] | null
          average_rating: number | null
          category: number | null
          city: string | null
          country: string | null
          created_at: string | null
          description: string | null
          features_hotel: Json | null
          features_room: Json | null
          id: string | null
          ideal_guests: string | null
          is_featured: boolean | null
          main_image_url: string | null
          meal_plans: string[] | null
          name: string | null
          perfect_location: string | null
          price_per_month: number | null
          pricingmatrix: Json | null
          property_type: string | null
          rates: Json | null
          stay_lengths: number[] | null
          style: string | null
          updated_at: string | null
        }
        Insert: {
          address?: string | null
          atmosphere?: string | null
          available_months?: string[] | null
          average_rating?: never
          category?: number | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          description?: string | null
          features_hotel?: Json | null
          features_room?: Json | null
          id?: string | null
          ideal_guests?: string | null
          is_featured?: boolean | null
          main_image_url?: string | null
          meal_plans?: string[] | null
          name?: string | null
          perfect_location?: string | null
          price_per_month?: number | null
          pricingmatrix?: Json | null
          property_type?: string | null
          rates?: Json | null
          stay_lengths?: number[] | null
          style?: string | null
          updated_at?: string | null
        }
        Update: {
          address?: string | null
          atmosphere?: string | null
          available_months?: string[] | null
          average_rating?: never
          category?: number | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          description?: string | null
          features_hotel?: Json | null
          features_room?: Json | null
          id?: string | null
          ideal_guests?: string | null
          is_featured?: boolean | null
          main_image_url?: string | null
          meal_plans?: string[] | null
          name?: string | null
          perfect_location?: string | null
          price_per_month?: number | null
          pricingmatrix?: Json | null
          property_type?: string | null
          rates?: Json | null
          stay_lengths?: number[] | null
          style?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      hotels_with_filters_view: {
        Row: {
          address: string | null
          atmosphere: string | null
          available_months: string[] | null
          average_rating: number | null
          category: number | null
          city: string | null
          country: string | null
          created_at: string | null
          description: string | null
          features_hotel: Json | null
          features_room: Json | null
          hotel_activities: Json | null
          hotel_images: Json | null
          hotel_themes: Json | null
          id: string | null
          ideal_guests: string | null
          is_featured: boolean | null
          main_image_url: string | null
          meal_plans: string[] | null
          name: string | null
          perfect_location: string | null
          price_per_month: number | null
          pricingmatrix: Json | null
          property_type: string | null
          rates: Json | null
          stay_lengths: number[] | null
          style: string | null
          updated_at: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      assign_dual_roles_to_user: {
        Args: { user_email: string }
        Returns: undefined
      }
      assign_user_role: {
        Args: { p_email: string; p_role: string; p_user_id: string }
        Returns: boolean
      }
      audit_commission_operation: {
        Args: {
          p_booking_id: string
          p_commission_source_id: string
          p_commission_source_type: string
          p_new_state: Json
          p_notes?: string
          p_operation: string
          p_previous_state: Json
        }
        Returns: undefined
      }
      can_access_sensitive_hotel_data: {
        Args: { hotel_id_param: string }
        Returns: boolean
      }
      check_agent_hotel_eligibility: {
        Args: { p_agent_id: string; p_hotel_id: string }
        Returns: boolean
      }
      check_email_role_exists: {
        Args: { p_email: string }
        Returns: string
      }
      check_package_availability: {
        Args: { p_package_id: string; p_rooms_needed: number }
        Returns: boolean
      }
      check_package_availability_enhanced: {
        Args: { p_package_id: string; p_rooms_needed: number }
        Returns: boolean
      }
      check_rate_limit: {
        Args: {
          p_action_type: string
          p_identifier: string
          p_max_attempts?: number
          p_window_minutes?: number
        }
        Returns: boolean
      }
      check_version_conflict: {
        Args: { p_expected_version: number; p_hotel_id: string }
        Returns: boolean
      }
      cleanup_expired_idempotency_keys: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      cleanup_old_audit_logs: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      cleanup_stale_hotel_locks: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      cleanup_stuck_accounts: {
        Args: Record<PropertyKey, never>
        Returns: {
          cleaned_user_id: string
          email: string
        }[]
      }
      cleanup_test_data: {
        Args: { p_test_session_id: string }
        Returns: undefined
      }
      code_contains_o: {
        Args: { code: string }
        Returns: boolean
      }
      create_booking_commission: {
        Args: {
          p_booking_id: string
          p_commission_percent: number
          p_commission_source_id: string
          p_commission_source_type: string
          p_commission_usd: number
          p_referred_by: string
        }
        Returns: Json
      }
      create_password_reset_token: {
        Args: { p_email: string }
        Returns: string
      }
      create_test_user_profile: {
        Args: {
          p_email: string
          p_first_name?: string
          p_last_name?: string
          p_role: string
        }
        Returns: string
      }
      delete_auth_user_by_email: {
        Args: { p_email: string }
        Returns: boolean
      }
      detect_incomplete_signups: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          email: string
          missing_components: string[]
          user_id: string
        }[]
      }
      generate_agent_code: {
        Args: { first_name: string; last_name: string }
        Returns: string
      }
      generate_association_code: {
        Args: { association_name: string }
        Returns: string
      }
      generate_code_digits: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_code_suffix: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_commission_entity_code: {
        Args: { prefix: string }
        Returns: string
      }
      generate_leader_referral_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_non_commission_entity_code: {
        Args: { prefix: string }
        Returns: string
      }
      get_activities_with_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          activity_id: string
          activity_name: string
          hotel_count: number
        }[]
      }
      get_cities_by_country: {
        Args: { country_filter?: string }
        Returns: {
          city_name: string
          country_code: string
          hotel_count: number
        }[]
      }
      get_hotel_sensitive_data: {
        Args: { hotel_id: string }
        Returns: {
          banking_info: Json
          contact_email: string
          contact_name: string
          contact_phone: string
          contact_website: string
          is_locked: boolean
          locked_at: string
          locked_by: string
          owner_id: string
          pending_changes: Json
          referral_code: string
          referred_by: string
          rejection_reason: string
        }[]
      }
      get_hotels_without_images: {
        Args: Record<PropertyKey, never>
        Returns: {
          city: string
          country: string
          created_at: string
          hotel_id: string
          hotel_name: string
          hotel_status: string
        }[]
      }
      get_my_roles: {
        Args: Record<PropertyKey, never>
        Returns: {
          role: string
        }[]
      }
      get_price_distribution: {
        Args: Record<PropertyKey, never>
        Returns: {
          avg_price: number
          hotel_count: number
          max_price: number
          min_price: number
        }[]
      }
      get_themes_with_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          hotel_count: number
          level: number
          theme_id: string
          theme_name: string
        }[]
      }
      get_unique_countries: {
        Args: Record<PropertyKey, never>
        Returns: {
          country_code: string
          country_name: string
          hotel_count: number
        }[]
      }
      get_unique_property_styles: {
        Args: Record<PropertyKey, never>
        Returns: {
          hotel_count: number
          property_style: string
        }[]
      }
      get_unique_property_types: {
        Args: Record<PropertyKey, never>
        Returns: {
          hotel_count: number
          property_type: string
        }[]
      }
      get_user_admin_status: {
        Args: { user_id?: string }
        Returns: boolean
      }
      has_role: {
        Args: { role_name: string }
        Returns: boolean
      }
      hotel_has_valid_images: {
        Args: { hotel_id: string }
        Returns: boolean
      }
      is_admin: {
        Args: { user_id?: string }
        Returns: boolean
      }
      is_admin_bypass_rls: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_admin_simple: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_admin_user: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_development_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      lock_hotel_for_editing: {
        Args: { p_hotel_id: string; p_lock?: boolean }
        Returns: boolean
      }
      migrate_existing_codes: {
        Args: Record<PropertyKey, never>
        Returns: {
          action: string
          new_code: string
          old_code: string
          record_id: string
          table_name: string
        }[]
      }
      normalize_activity_name: {
        Args: { activity_name: string }
        Returns: string
      }
      resend_hotel_admin_notification: {
        Args: { user_id: string }
        Returns: boolean
      }
      reserve_package_rooms: {
        Args: { p_package_id: string; p_rooms_to_reserve: number }
        Returns: boolean
      }
      reserve_package_rooms_enhanced: {
        Args: { p_package_id: string; p_rooms_to_reserve: number }
        Returns: boolean
      }
      restore_package_availability: {
        Args: { p_package_id: string; p_rooms_to_restore: number }
        Returns: boolean
      }
      restore_package_availability_enhanced: {
        Args: { p_package_id: string; p_rooms_to_restore: number }
        Returns: boolean
      }
      submit_hotel_registration: {
        Args:
          | {
              availability_packages: Json[]
              hotel_activities: string[]
              hotel_data: Json
              hotel_images: Json[]
              hotel_themes: string[]
            }
          | {
              availability_packages?: Json[]
              dev_mode?: boolean
              hotel_activities?: string[]
              hotel_data: Json
              hotel_images?: Json[]
              hotel_themes?: string[]
            }
          | {
              availability_packages?: Json[]
              dev_mode?: boolean
              hotel_activities?: string[]
              hotel_data: Json
              hotel_images?: Json[]
              hotel_themes?: string[]
              source_origin_param?: string
            }
          | {
              availability_packages?: Json
              hotel_activities?: Json
              hotel_data: Json
              hotel_images?: Json
              hotel_themes?: Json
            }
        Returns: Json
      }
      test_availability_atomic_booking: {
        Args: { p_package_id: string; p_rooms_needed: number }
        Returns: Json
      }
      trigger_batch_hotel_translations: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      trigger_missed_association_notifications: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      validate_commission_calculation: {
        Args: { p_booking_amount: number; p_commission_percent: number }
        Returns: Json
      }
      validate_commission_entity_code: {
        Args: { code: string; expected_prefix: string }
        Returns: boolean
      }
      validate_non_commission_entity_code: {
        Args: { code: string; expected_prefix: string }
        Returns: boolean
      }
      validate_password_reset_token: {
        Args: { p_token: string }
        Returns: {
          email: string
          user_id: string
        }[]
      }
      validate_password_strength: {
        Args: { password: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
