export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          phone: string | null
          avatar_url: string | null
          preferred_language: 'en' | 'ta'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          phone?: string | null
          avatar_url?: string | null
          preferred_language?: 'en' | 'ta'
          created_at?: string
          updated_at?: string
        }
        Update: {
          email?: string
          full_name?: string | null
          phone?: string | null
          avatar_url?: string | null
          preferred_language?: 'en' | 'ta'
          updated_at?: string
        }
      }
      admin_users: {
        Row: {
          id: string
          user_id: string
          role: 'super_admin' | 'admin' | 'editor'
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          role?: 'super_admin' | 'admin' | 'editor'
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          role?: 'super_admin' | 'admin' | 'editor'
          is_active?: boolean
          updated_at?: string
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          name_ta: string | null
          slug: string
          description: string | null
          description_ta: string | null
          image_url: string | null
          icon: string | null
          display_order: number
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          name_ta?: string | null
          slug: string
          description?: string | null
          description_ta?: string | null
          image_url?: string | null
          icon?: string | null
          display_order?: number
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          name_ta?: string | null
          slug?: string
          description?: string | null
          description_ta?: string | null
          image_url?: string | null
          icon?: string | null
          display_order?: number
          is_active?: boolean
          updated_at?: string
        }
      }
      products: {
        Row: {
          id: string
          sku: string
          name: string
          name_ta: string | null
          slug: string
          description: string | null
          description_ta: string | null
          category_id: string
          subcategory_id: string | null
          price: number
          compare_at_price: number | null
          cost_price: number | null
          stock_quantity: number
          low_stock_threshold: number
          is_in_stock: boolean
          is_backordered: boolean
          track_quantity: boolean
          fabric: string | null
          fabric_ta: string | null
          weight_grams: number | null
          care_instructions: string | null
          care_instructions_ta: string | null
          size_guide: string | null
          is_active: boolean
          is_featured: boolean
          is_trending: boolean
          is_new_arrival: boolean
          meta_title: string | null
          meta_description: string | null
          seo_keywords: string[] | null
          view_count: number
          whatsapp_click_count: number
          created_at: string
          updated_at: string
          published_at: string | null
        }
        Insert: {
          id?: string
          sku: string
          name: string
          name_ta?: string | null
          slug: string
          description?: string | null
          description_ta?: string | null
          category_id: string
          subcategory_id?: string | null
          price: number
          compare_at_price?: number | null
          cost_price?: number | null
          stock_quantity?: number
          low_stock_threshold?: number
          is_in_stock?: boolean
          is_backordered?: boolean
          track_quantity?: boolean
          fabric?: string | null
          fabric_ta?: string | null
          weight_grams?: number | null
          care_instructions?: string | null
          care_instructions_ta?: string | null
          size_guide?: string | null
          is_active?: boolean
          is_featured?: boolean
          is_trending?: boolean
          is_new_arrival?: boolean
          meta_title?: string | null
          meta_description?: string | null
          seo_keywords?: string[] | null
          view_count?: number
          whatsapp_click_count?: number
          created_at?: string
          updated_at?: string
          published_at?: string | null
        }
        Update: {
          sku?: string
          name?: string
          name_ta?: string | null
          slug?: string
          description?: string | null
          description_ta?: string | null
          category_id?: string
          subcategory_id?: string | null
          price?: number
          compare_at_price?: number | null
          cost_price?: number | null
          stock_quantity?: number
          low_stock_threshold?: number
          is_in_stock?: boolean
          is_backordered?: boolean
          track_quantity?: boolean
          fabric?: string | null
          fabric_ta?: string | null
          weight_grams?: number | null
          care_instructions?: string | null
          care_instructions_ta?: string | null
          size_guide?: string | null
          is_active?: boolean
          is_featured?: boolean
          is_trending?: boolean
          is_new_arrival?: boolean
          meta_title?: string | null
          meta_description?: string | null
          seo_keywords?: string[] | null
          view_count?: number
          whatsapp_click_count?: number
          updated_at?: string
          published_at?: string | null
        }
      }
      product_images: {
        Row: {
          id: string
          product_id: string
          image_url: string
          alt_text: string | null
          display_order: number
          is_primary: boolean
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          image_url: string
          alt_text?: string | null
          display_order?: number
          is_primary?: boolean
          created_at?: string
        }
        Update: {
          image_url?: string
          alt_text?: string | null
          display_order?: number
          is_primary?: boolean
        }
      }
      product_sizes: {
        Row: {
          id: string
          product_id: string
          size: string
          size_ta: string | null
          quantity: number
          is_available: boolean
          display_order: number
        }
        Insert: {
          id?: string
          product_id: string
          size: string
          size_ta?: string | null
          quantity?: number
          is_available?: boolean
          display_order?: number
        }
        Update: {
          size?: string
          size_ta?: string | null
          quantity?: number
          is_available?: boolean
          display_order?: number
        }
      }
      product_colors: {
        Row: {
          id: string
          product_id: string
          color_name: string
          color_name_ta: string | null
          color_code: string | null
          image_url: string | null
          is_available: boolean
          display_order: number
        }
        Insert: {
          id?: string
          product_id: string
          color_name: string
          color_name_ta?: string | null
          color_code?: string | null
          image_url?: string | null
          is_available?: boolean
          display_order?: number
        }
        Update: {
          color_name?: string
          color_name_ta?: string | null
          color_code?: string | null
          image_url?: string | null
          is_available?: boolean
          display_order?: number
        }
      }
      offers: {
        Row: {
          id: string
          name: string
          name_ta: string | null
          description: string | null
          description_ta: string | null
          discount_type: 'percentage' | 'fixed_amount'
          discount_value: number
          starts_at: string
          ends_at: string
          is_active: boolean
          auto_apply: boolean
          banner_text: string | null
          banner_text_ta: string | null
          banner_background_color: string
          banner_text_color: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          name_ta?: string | null
          description?: string | null
          description_ta?: string | null
          discount_type: 'percentage' | 'fixed_amount'
          discount_value: number
          starts_at: string
          ends_at: string
          is_active?: boolean
          auto_apply?: boolean
          banner_text?: string | null
          banner_text_ta?: string | null
          banner_background_color?: string
          banner_text_color?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          name_ta?: string | null
          description?: string | null
          description_ta?: string | null
          discount_type?: 'percentage' | 'fixed_amount'
          discount_value?: number
          starts_at?: string
          ends_at?: string
          is_active?: boolean
          auto_apply?: boolean
          banner_text?: string | null
          banner_text_ta?: string | null
          banner_background_color?: string
          banner_text_color?: string
          updated_at?: string
        }
      }
      product_offers: {
        Row: {
          id: string
          product_id: string
          offer_id: string
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          offer_id: string
          created_at?: string
        }
        Update: {}
      }
      customer_inquiries: {
        Row: {
          id: string
          customer_name: string
          customer_email: string | null
          customer_phone: string
          customer_id: string | null
          product_id: string
          product_name: string
          selected_size: string | null
          selected_color: string | null
          quantity: number
          price_at_inquiry: number
          inquiry_type: 'order' | 'inquiry' | 'size_query' | 'stock_query' | 'custom_order'
          message: string | null
          status: 'pending' | 'contacted' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          whatsapp_message_id: string | null
          source_device: string | null
          created_at: string
          updated_at: string
          contacted_at: string | null
          confirmed_at: string | null
          delivered_at: string | null
        }
        Insert: {
          id?: string
          customer_name: string
          customer_email?: string | null
          customer_phone: string
          customer_id?: string | null
          product_id: string
          product_name: string
          selected_size?: string | null
          selected_color?: string | null
          quantity?: number
          price_at_inquiry: number
          inquiry_type?: 'order' | 'inquiry' | 'size_query' | 'stock_query' | 'custom_order'
          message?: string | null
          status?: 'pending' | 'contacted' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          whatsapp_message_id?: string | null
          source_device?: string | null
          created_at?: string
          updated_at?: string
          contacted_at?: string | null
          confirmed_at?: string | null
          delivered_at?: string | null
        }
        Update: {
          customer_name?: string
          customer_email?: string | null
          customer_phone?: string
          customer_id?: string | null
          product_id?: string
          product_name?: string
          selected_size?: string | null
          selected_color?: string | null
          quantity?: number
          price_at_inquiry?: number
          inquiry_type?: 'order' | 'inquiry' | 'size_query' | 'stock_query' | 'custom_order'
          message?: string | null
          status?: 'pending' | 'contacted' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          whatsapp_message_id?: string | null
          source_device?: string | null
          updated_at?: string
          contacted_at?: string | null
          confirmed_at?: string | null
          delivered_at?: string | null
        }
      }
      wishlist: {
        Row: {
          id: string
          user_id: string
          product_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          product_id: string
          created_at?: string
        }
        Update: {}
      }
      reviews: {
        Row: {
          id: string
          product_id: string
          user_id: string | null
          reviewer_name: string | null
          reviewer_email: string | null
          rating: number
          title: string | null
          review_text: string | null
          photos: string[] | null
          is_verified_purchase: boolean
          is_approved: boolean
          helpful_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          product_id: string
          user_id?: string | null
          reviewer_name?: string | null
          reviewer_email?: string | null
          rating: number
          title?: string | null
          review_text?: string | null
          photos?: string[] | null
          is_verified_purchase?: boolean
          is_approved?: boolean
          helpful_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          rating?: number
          title?: string | null
          review_text?: string | null
          photos?: string[] | null
          is_verified_purchase?: boolean
          is_approved?: boolean
          helpful_count?: number
          updated_at?: string
        }
      }
      cart: {
        Row: {
          id: string
          user_id: string | null
          session_id: string | null
          product_id: string
          selected_size: string | null
          selected_color: string | null
          quantity: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          session_id?: string | null
          product_id: string
          selected_size?: string | null
          selected_color?: string | null
          quantity?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          selected_size?: string | null
          selected_color?: string | null
          quantity?: number
          updated_at?: string
        }
      }
      banners: {
        Row: {
          id: string
          title: string
          title_ta: string | null
          subtitle: string | null
          subtitle_ta: string | null
          image_url: string
          mobile_image_url: string | null
          video_url: string | null
          link_url: string | null
          link_text: string | null
          link_text_ta: string | null
          position: 'hero' | 'top' | 'middle' | 'bottom' | 'sidebar'
          display_order: number
          starts_at: string | null
          ends_at: string | null
          is_active: boolean
          overlay_color: string | null
          text_color: string
          text_position: string | null
          click_count: number
          view_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          title_ta?: string | null
          subtitle?: string | null
          subtitle_ta?: string | null
          image_url: string
          mobile_image_url?: string | null
          video_url?: string | null
          link_url?: string | null
          link_text?: string | null
          link_text_ta?: string | null
          position?: 'hero' | 'top' | 'middle' | 'bottom' | 'sidebar'
          display_order?: number
          starts_at?: string | null
          ends_at?: string | null
          is_active?: boolean
          overlay_color?: string | null
          text_color?: string
          text_position?: string | null
          click_count?: number
          view_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          title?: string
          title_ta?: string | null
          subtitle?: string | null
          subtitle_ta?: string | null
          image_url?: string
          mobile_image_url?: string | null
          video_url?: string | null
          link_url?: string | null
          link_text?: string | null
          link_text_ta?: string | null
          position?: 'hero' | 'top' | 'middle' | 'bottom' | 'sidebar'
          display_order?: number
          starts_at?: string | null
          ends_at?: string | null
          is_active?: boolean
          overlay_color?: string | null
          text_color?: string
          text_position?: string | null
          click_count?: number
          view_count?: number
          updated_at?: string
        }
      }
      festival_campaigns: {
        Row: {
          id: string
          name: string
          name_ta: string | null
          slug: string
          festival_name: string
          festival_name_ta: string | null
          description: string | null
          description_ta: string | null
          primary_color: string
          secondary_color: string
          accent_color: string
          banner_image_url: string | null
          logo_url: string | null
          starts_at: string
          ends_at: string
          is_active: boolean
          featured_product_ids: string[] | null
          special_discount_percent: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          name_ta?: string | null
          slug: string
          festival_name: string
          festival_name_ta?: string | null
          description?: string | null
          description_ta?: string | null
          primary_color?: string
          secondary_color?: string
          accent_color?: string
          banner_image_url?: string | null
          logo_url?: string | null
          starts_at: string
          ends_at: string
          is_active?: boolean
          featured_product_ids?: string[] | null
          special_discount_percent?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          name_ta?: string | null
          slug?: string
          festival_name?: string
          festival_name_ta?: string | null
          description?: string | null
          description_ta?: string | null
          primary_color?: string
          secondary_color?: string
          accent_color?: string
          banner_image_url?: string | null
          logo_url?: string | null
          starts_at?: string
          ends_at?: string
          is_active?: boolean
          featured_product_ids?: string[] | null
          special_discount_percent?: number | null
          updated_at?: string
        }
      }
      instagram_posts: {
        Row: {
          id: string
          instagram_id: string
          media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM' | 'REEL' | null
          media_url: string
          thumbnail_url: string | null
          permalink: string | null
          caption: string | null
          tagged_product_ids: string[] | null
          display_order: number
          is_visible: boolean
          like_count: number
          comment_count: number
          click_count: number
          created_at: string
          instagram_timestamp: string | null
        }
        Insert: {
          id?: string
          instagram_id: string
          media_type?: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM' | 'REEL' | null
          media_url: string
          thumbnail_url?: string | null
          permalink?: string | null
          caption?: string | null
          tagged_product_ids?: string[] | null
          display_order?: number
          is_visible?: boolean
          like_count?: number
          comment_count?: number
          click_count?: number
          created_at?: string
          instagram_timestamp?: string | null
        }
        Update: {
          media_type?: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM' | 'REEL' | null
          media_url?: string
          thumbnail_url?: string | null
          permalink?: string | null
          caption?: string | null
          tagged_product_ids?: string[] | null
          display_order?: number
          is_visible?: boolean
          like_count?: number
          comment_count?: number
          click_count?: number
          instagram_timestamp?: string | null
        }
      }
      page_sections: {
        Row: {
          id: string
          section_type: string
          section_config: Json
          display_order: number
          is_visible: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          section_type: string
          section_config?: Json
          display_order?: number
          is_visible?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          section_type?: string
          section_config?: Json
          display_order?: number
          is_visible?: boolean
          updated_at?: string
        }
      }
      delivery_pincodes: {
        Row: {
          id: string
          pincode: string
          is_serviceable: boolean
          delivery_days: number
          cod_available: boolean
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          pincode: string
          is_serviceable?: boolean
          delivery_days?: number
          cod_available?: boolean
          notes?: string | null
          created_at?: string
        }
        Update: {
          is_serviceable?: boolean
          delivery_days?: number
          cod_available?: boolean
          notes?: string | null
        }
      }
      analytics_events: {
        Row: {
          id: string
          event_type: string
          event_data: Json
          user_id: string | null
          session_id: string | null
          user_agent: string | null
          ip_address: string | null
          referrer: string | null
          created_at: string
        }
        Insert: {
          id?: string
          event_type: string
          event_data?: Json
          user_id?: string | null
          session_id?: string | null
          user_agent?: string | null
          ip_address?: string | null
          referrer?: string | null
          created_at?: string
        }
        Update: {}
      }
      search_logs: {
        Row: {
          id: string
          search_term: string
          results_count: number
          user_id: string | null
          session_id: string | null
          clicked_product_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          search_term: string
          results_count?: number
          user_id?: string | null
          session_id?: string | null
          clicked_product_id?: string | null
          created_at?: string
        }
        Update: {}
      }
      inventory_logs: {
        Row: {
          id: string
          product_id: string
          action: 'stock_added' | 'stock_removed' | 'stock_adjusted' | 'order_placed' | 'order_cancelled' | 'restock'
          quantity_change: number
          quantity_before: number
          quantity_after: number
          notes: string | null
          performed_by: string | null
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          action: 'stock_added' | 'stock_removed' | 'stock_adjusted' | 'order_placed' | 'order_cancelled' | 'restock'
          quantity_change: number
          quantity_before: number
          quantity_after: number
          notes?: string | null
          performed_by?: string | null
          created_at?: string
        }
        Update: {}
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
  }
}

export type Profile = Database['public']['Tables']['profiles']['Row']
export type AdminUser = Database['public']['Tables']['admin_users']['Row']
export type Category = Database['public']['Tables']['categories']['Row']
export type Product = Database['public']['Tables']['products']['Row']
export type ProductImage = Database['public']['Tables']['product_images']['Row']
export type ProductSize = Database['public']['Tables']['product_sizes']['Row']
export type ProductColor = Database['public']['Tables']['product_colors']['Row']
export type Offer = Database['public']['Tables']['offers']['Row']
export type ProductOffer = Database['public']['Tables']['product_offers']['Row']
export type CustomerInquiry = Database['public']['Tables']['customer_inquiries']['Row']
export type Wishlist = Database['public']['Tables']['wishlist']['Row']
export type Review = Database['public']['Tables']['reviews']['Row']
export type Cart = Database['public']['Tables']['cart']['Row']
export type Banner = Database['public']['Tables']['banners']['Row']
export type FestivalCampaign = Database['public']['Tables']['festival_campaigns']['Row']
export type InstagramPost = Database['public']['Tables']['instagram_posts']['Row']
export type PageSection = Database['public']['Tables']['page_sections']['Row']
export type DeliveryPincode = Database['public']['Tables']['delivery_pincodes']['Row']
export type AnalyticsEvent = Database['public']['Tables']['analytics_events']['Row']
export type SearchLog = Database['public']['Tables']['search_logs']['Row']
export type InventoryLog = Database['public']['Tables']['inventory_logs']['Row']
