-- Core schema for Dharvi Closets (run in Supabase SQL editor or via supabase CLI)
-- Enables pgcrypto for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  full_name text,
  phone text,
  avatar_url text,
  preferred_language text DEFAULT 'en',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Admin users
CREATE TABLE IF NOT EXISTS public.admin_users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  role text DEFAULT 'editor',
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Categories
CREATE TABLE IF NOT EXISTS public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  name_ta text,
  slug text NOT NULL UNIQUE,
  description text,
  description_ta text,
  image_url text,
  icon text,
  display_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Products
CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sku text NOT NULL,
  name text NOT NULL,
  name_ta text,
  slug text NOT NULL UNIQUE,
  description text,
  description_ta text,
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  subcategory_id uuid,
  price numeric(10,2) NOT NULL DEFAULT 0,
  compare_at_price numeric(10,2),
  cost_price numeric(10,2),
  stock_quantity integer DEFAULT 0,
  low_stock_threshold integer DEFAULT 5,
  is_in_stock boolean DEFAULT true,
  is_backordered boolean DEFAULT false,
  track_quantity boolean DEFAULT true,
  fabric text,
  fabric_ta text,
  weight_grams integer,
  care_instructions text,
  care_instructions_ta text,
  size_guide text,
  is_active boolean DEFAULT true,
  is_featured boolean DEFAULT false,
  is_trending boolean DEFAULT false,
  is_new_arrival boolean DEFAULT false,
  meta_title text,
  meta_description text,
  seo_keywords text[],
  view_count integer DEFAULT 0,
  whatsapp_click_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  published_at timestamptz
);

-- Product images
CREATE TABLE IF NOT EXISTS public.product_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES public.products(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  alt_text text,
  display_order integer DEFAULT 0,
  is_primary boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Product sizes
CREATE TABLE IF NOT EXISTS public.product_sizes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES public.products(id) ON DELETE CASCADE,
  size text NOT NULL,
  size_ta text,
  quantity integer DEFAULT 0,
  is_available boolean DEFAULT true,
  display_order integer DEFAULT 0
);

-- Product colors
CREATE TABLE IF NOT EXISTS public.product_colors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES public.products(id) ON DELETE CASCADE,
  color_name text NOT NULL,
  color_name_ta text,
  color_code text,
  image_url text,
  is_available boolean DEFAULT true,
  display_order integer DEFAULT 0
);

-- Offers
CREATE TABLE IF NOT EXISTS public.offers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  name_ta text,
  description text,
  description_ta text,
  discount_type text NOT NULL,
  discount_value numeric(10,2) NOT NULL DEFAULT 0,
  starts_at timestamptz DEFAULT now(),
  ends_at timestamptz,
  is_active boolean DEFAULT true,
  auto_apply boolean DEFAULT false,
  banner_text text,
  banner_text_ta text,
  banner_background_color text DEFAULT '#ffffff',
  banner_text_color text DEFAULT '#000000',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Product offers (join table)
CREATE TABLE IF NOT EXISTS public.product_offers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES public.products(id) ON DELETE CASCADE,
  offer_id uuid REFERENCES public.offers(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Customer inquiries
CREATE TABLE IF NOT EXISTS public.customer_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text,
  customer_phone text NOT NULL,
  customer_id uuid,
  product_id uuid REFERENCES public.products(id),
  product_name text NOT NULL,
  selected_size text,
  selected_color text,
  quantity integer DEFAULT 1,
  price_at_inquiry numeric(10,2) DEFAULT 0,
  inquiry_type text DEFAULT 'inquiry',
  message text,
  status text DEFAULT 'pending',
  whatsapp_message_id text,
  source_device text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  contacted_at timestamptz,
  confirmed_at timestamptz,
  delivered_at timestamptz
);

-- Wishlist
CREATE TABLE IF NOT EXISTS public.wishlist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  product_id uuid REFERENCES public.products(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

-- Reviews
CREATE TABLE IF NOT EXISTS public.reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES public.products(id) ON DELETE CASCADE,
  user_id uuid,
  reviewer_name text,
  reviewer_email text,
  rating integer NOT NULL DEFAULT 5,
  title text,
  review_text text,
  photos text[],
  is_verified_purchase boolean DEFAULT false,
  is_approved boolean DEFAULT false,
  helpful_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Cart
CREATE TABLE IF NOT EXISTS public.cart (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  session_id text,
  product_id uuid REFERENCES public.products(id) ON DELETE CASCADE,
  selected_size text,
  selected_color text,
  quantity integer DEFAULT 1,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Banners
CREATE TABLE IF NOT EXISTS public.banners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  title_ta text,
  subtitle text,
  subtitle_ta text,
  image_url text NOT NULL,
  mobile_image_url text,
  video_url text,
  link_url text,
  link_text text,
  link_text_ta text,
  position text DEFAULT 'hero',
  display_order integer DEFAULT 0,
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean DEFAULT true,
  overlay_color text,
  text_color text DEFAULT '#000000',
  text_position text,
  click_count integer DEFAULT 0,
  view_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Festival campaigns
CREATE TABLE IF NOT EXISTS public.festival_campaigns (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  name_ta text,
  slug text NOT NULL UNIQUE,
  festival_name text NOT NULL,
  festival_name_ta text,
  description text,
  description_ta text,
  primary_color text DEFAULT '#000000',
  secondary_color text DEFAULT '#ffffff',
  accent_color text DEFAULT '#ffcc00',
  banner_image_url text,
  logo_url text,
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean DEFAULT false,
  featured_product_ids uuid[],
  special_discount_percent integer,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Instagram posts
CREATE TABLE IF NOT EXISTS public.instagram_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  instagram_id text NOT NULL,
  media_type text,
  media_url text NOT NULL,
  thumbnail_url text,
  permalink text,
  caption text,
  tagged_product_ids uuid[],
  display_order integer DEFAULT 0,
  is_visible boolean DEFAULT true,
  like_count integer DEFAULT 0,
  comment_count integer DEFAULT 0,
  click_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  instagram_timestamp timestamptz
);

-- Page sections (CMS blocks)
CREATE TABLE IF NOT EXISTS public.page_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section_type text NOT NULL,
  section_config jsonb,
  display_order integer DEFAULT 0,
  is_visible boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Delivery pincodes
CREATE TABLE IF NOT EXISTS public.delivery_pincodes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pincode text NOT NULL,
  is_serviceable boolean DEFAULT true,
  delivery_days integer DEFAULT 3,
  cod_available boolean DEFAULT false,
  notes text,
  created_at timestamptz DEFAULT now()
);

-- Analytics events
CREATE TABLE IF NOT EXISTS public.analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type text NOT NULL,
  event_data jsonb,
  user_id uuid,
  session_id text,
  user_agent text,
  ip_address text,
  referrer text,
  created_at timestamptz DEFAULT now()
);

-- Search logs
CREATE TABLE IF NOT EXISTS public.search_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  search_term text NOT NULL,
  results_count integer DEFAULT 0,
  user_id uuid,
  session_id text,
  clicked_product_id uuid,
  created_at timestamptz DEFAULT now()
);

-- Inventory logs
CREATE TABLE IF NOT EXISTS public.inventory_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid REFERENCES public.products(id) ON DELETE CASCADE,
  action text NOT NULL,
  quantity_change integer NOT NULL,
  quantity_before integer NOT NULL,
  quantity_after integer NOT NULL,
  notes text,
  performed_by uuid,
  created_at timestamptz DEFAULT now()
);

-- Trigger to update updated_at on row change
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Attach trigger to tables that have updated_at
DO $$
DECLARE
  tbl text;
BEGIN
  FOR tbl IN SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename IN (
    'profiles','admin_users','categories','products','product_images','offers','product_offers','customer_inquiries','reviews','banners','festival_campaigns','instagram_posts','page_sections')
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS trg_update_updated_at ON public.%I;', tbl);
    EXECUTE format('CREATE TRIGGER trg_update_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE PROCEDURE public.update_updated_at_column();', tbl);
  END LOOP;
END$$;

-- End of schema
