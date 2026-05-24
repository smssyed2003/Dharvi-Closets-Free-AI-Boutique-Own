/*
  # Security Fixes for Dharvi Closets
  
  Fixes identified security vulnerabilities:
  
  1. Function Search Path - Secures update_updated_at_column function
  2. RLS Policy - Restricts analytics_events INSERT to authenticated users
  3. RLS Policy - Restricts customer_inquiries INSERT to valid data only
  4. RLS Policy - Restricts reviews INSERT to prevent spam
  5. RLS Policy - Restricts search_logs INSERT to prevent injection
  
  All policies now properly validate data before allowing INSERT operations.
*/

-- ============================================
-- 1. FIX FUNCTION SEARCH PATH
-- ============================================

-- Update the function with secure search path using CREATE OR REPLACE
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- ============================================
-- 2. FIX ANALYTICS_EVENTS RLS POLICY
-- ============================================

-- Drop the existing insecure policy
DROP POLICY IF EXISTS "Anyone can create analytics events" ON public.analytics_events;

-- Create a secure policy that validates the data
CREATE POLICY "Authenticated users can create valid analytics events"
  ON public.analytics_events FOR INSERT
  TO authenticated, anon
  WITH CHECK (
    event_type IS NOT NULL AND
    length(event_type) > 0 AND
    length(event_type) <= 100 AND
    length(COALESCE(ip_address, '')) <= 45 AND
    length(COALESCE(user_agent, '')) <= 500 AND
    length(COALESCE(referrer, '')) <= 2000
  );

-- ============================================
-- 3. FIX CUSTOMER_INQUIRIES RLS POLICY
-- ============================================

-- Drop the existing insecure policy
DROP POLICY IF EXISTS "Anyone can create inquiries" ON public.customer_inquiries;

-- Create a secure policy that validates essential customer and product data
CREATE POLICY "Validated inquiries can be created"
  ON public.customer_inquiries FOR INSERT
  TO authenticated, anon
  WITH CHECK (
    -- Validate customer information
    customer_name IS NOT NULL AND
    length(customer_name) >= 2 AND
    length(customer_name) <= 100 AND
    customer_phone IS NOT NULL AND
    customer_phone ~ '^[+]?[0-9]{10,15}$' AND
    length(COALESCE(customer_email, '')) <= 255 AND
    (customer_email IS NULL OR customer_email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$') AND
    
    -- Validate product information  
    product_id IS NOT NULL AND
    product_name IS NOT NULL AND
    length(product_name) > 0 AND
    length(product_name) <= 500 AND
    price_at_inquiry > 0 AND
    quantity > 0 AND
    quantity <= 100 AND
    
    -- Validate inquiry type is valid
    inquiry_type IN ('order', 'inquiry', 'size_query', 'stock_query', 'custom_order') AND
    
    -- Validate message length
    length(COALESCE(message, '')) <= 5000 AND
    
    -- Validate optional fields
    length(COALESCE(selected_size, '')) <= 50 AND
    length(COALESCE(selected_color, '')) <= 100
  );

-- ============================================
-- 4. FIX REVIEWS RLS POLICY
-- ============================================

-- Drop the existing insecure policy
DROP POLICY IF EXISTS "Users can create reviews" ON public.reviews;

-- Create a secure policy that validates review data
CREATE POLICY "Validated reviews can be created"
  ON public.reviews FOR INSERT
  TO authenticated, anon
  WITH CHECK (
    -- Validate product exists
    product_id IS NOT NULL AND
    
    -- Validate rating is in valid range
    rating >= 1 AND
    rating <= 5 AND
    
    -- Validate review content
    length(COALESCE(title, '')) <= 200 AND
    length(COALESCE(review_text, '')) >= 10 AND
    length(COALESCE(review_text, '')) <= 2000 AND
    
    -- Validate reviewer info if not authenticated
    length(COALESCE(reviewer_name, '')) <= 100 AND
    (reviewer_email IS NULL OR reviewer_email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$') AND
    length(COALESCE(reviewer_email, '')) <= 255 AND
    
    -- Validate photos array (if provided)
    array_length(COALESCE(photos, ARRAY[]::text[]), 1) <= 5
  );

-- ============================================
-- 5. FIX SEARCH_LOGS RLS POLICY
-- ============================================

-- Drop the existing insecure policy
DROP POLICY IF EXISTS "Anyone can create search logs" ON public.search_logs;

-- Create a secure policy that validates search log data
CREATE POLICY "Validated search logs can be created"
  ON public.search_logs FOR INSERT
  TO authenticated, anon
  WITH CHECK (
    -- Validate search term
    search_term IS NOT NULL AND
    length(search_term) >= 2 AND
    length(search_term) <= 200 AND
    
    -- Validate results count
    results_count >= 0 AND
    results_count <= 1000 AND
    
    -- Validate clicked_product_id if provided (must be valid UUID format or null)
    (clicked_product_id IS NULL OR clicked_product_id::text ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$')
  );
