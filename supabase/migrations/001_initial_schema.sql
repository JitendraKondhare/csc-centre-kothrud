-- ============================================================================
-- CSC CENTRE (आपले सरकार सेवा केंद्र) - Production Supabase Migration
-- Tables: admin_profiles, service_categories, services, website_settings,
--         banners, enquiries, social_links, business_information
-- ============================================================================

-- 1. Single Authorized Owner Admin Profile (Max 1 row enforced)
CREATE TABLE IF NOT EXISTS public.admin_profiles (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL DEFAULT 'CSC Centre Owner',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.is_owner_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_profiles
    WHERE id = 1 AND user_id = auth.uid()
  );
$$;

CREATE POLICY "Owner can read own profile"
  ON public.admin_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Owner can update own profile"
  ON public.admin_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- 2. Service Categories
CREATE TABLE IF NOT EXISTS public.service_categories (
  id TEXT PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,
  code TEXT NOT NULL,
  name_en TEXT NOT NULL,
  name_mr TEXT NOT NULL,
  description_mr TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_expandable BOOLEAN NOT NULL DEFAULT FALSE,
  is_liaison BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_service_categories_order ON public.service_categories(sort_order);

ALTER TABLE public.service_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read service_categories"
  ON public.service_categories FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Only owner can manage service_categories"
  ON public.service_categories FOR ALL
  TO authenticated
  USING (public.is_owner_admin())
  WITH CHECK (public.is_owner_admin());

-- 3. Services
CREATE TABLE IF NOT EXISTS public.services (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL REFERENCES public.service_categories(id) ON DELETE CASCADE,
  name_en TEXT NOT NULL,
  name_mr TEXT NOT NULL,
  description_mr TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  documents_required JSONB NOT NULL DEFAULT '[]'::jsonb,
  icon_name TEXT NOT NULL DEFAULT 'FileText',
  image_url TEXT NOT NULL DEFAULT '',
  whatsapp_message TEXT NOT NULL DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_popular BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_services_category_order ON public.services(category_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_services_active ON public.services(is_active);

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read active services"
  ON public.services FOR SELECT
  TO anon, authenticated
  USING (is_active = TRUE OR public.is_owner_admin());

CREATE POLICY "Only owner can manage services"
  ON public.services FOR ALL
  TO authenticated
  USING (public.is_owner_admin())
  WITH CHECK (public.is_owner_admin());

-- 4. Business Information (Single row id=1)
CREATE TABLE IF NOT EXISTS public.business_information (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  business_name TEXT NOT NULL DEFAULT 'CSC CENTRE',
  marathi_name TEXT NOT NULL DEFAULT 'आपले सरकार सेवा केंद्र',
  logo_url TEXT NOT NULL DEFAULT '',
  contact_number TEXT NOT NULL DEFAULT '+91 9823889924',
  whatsapp_number TEXT NOT NULL DEFAULT '919823889924',
  email TEXT NOT NULL DEFAULT '',
  address_mr TEXT NOT NULL DEFAULT '',
  address_en TEXT NOT NULL DEFAULT '',
  google_maps_embed_url TEXT NOT NULL DEFAULT '',
  google_maps_directions_url TEXT NOT NULL DEFAULT 'https://maps.app.goo.gl/UuYjgZqXc8guBWJV9',
  business_timings TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.business_information ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read business_information"
  ON public.business_information FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Only owner can manage business_information"
  ON public.business_information FOR ALL
  TO authenticated
  USING (public.is_owner_admin())
  WITH CHECK (public.is_owner_admin());

-- 5. Website Settings & SEO (Single row id=1)
CREATE TABLE IF NOT EXISTS public.website_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  hero_headline_mr TEXT NOT NULL DEFAULT '',
  hero_headline_en TEXT NOT NULL DEFAULT '',
  hero_description_mr TEXT NOT NULL DEFAULT '',
  about_headline_mr TEXT NOT NULL DEFAULT '',
  about_description_mr TEXT NOT NULL DEFAULT '',
  about_description_en TEXT NOT NULL DEFAULT '',
  footer_tagline_mr TEXT NOT NULL DEFAULT '',
  seo_title TEXT NOT NULL DEFAULT '',
  seo_meta_description TEXT NOT NULL DEFAULT '',
  seo_keywords TEXT NOT NULL DEFAULT '',
  seo_og_image_url TEXT NOT NULL DEFAULT '',
  ga_measurement_id TEXT NOT NULL DEFAULT '',
  google_site_verification TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.website_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read website_settings"
  ON public.website_settings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Only owner can manage website_settings"
  ON public.website_settings FOR ALL
  TO authenticated
  USING (public.is_owner_admin())
  WITH CHECK (public.is_owner_admin());

-- 6. Social Links (Single row id=1)
CREATE TABLE IF NOT EXISTS public.social_links (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  facebook TEXT NOT NULL DEFAULT '',
  instagram TEXT NOT NULL DEFAULT '',
  youtube TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read social_links"
  ON public.social_links FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Only owner can manage social_links"
  ON public.social_links FOR ALL
  TO authenticated
  USING (public.is_owner_admin())
  WITH CHECK (public.is_owner_admin());

-- 7. Banners
CREATE TABLE IF NOT EXISTS public.banners (
  id TEXT PRIMARY KEY,
  title_mr TEXT NOT NULL,
  title_en TEXT NOT NULL DEFAULT '',
  subtitle_mr TEXT NOT NULL DEFAULT '',
  cta_text TEXT NOT NULL DEFAULT '',
  cta_link TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  is_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  accent_color TEXT NOT NULL DEFAULT 'navy',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read enabled banners"
  ON public.banners FOR SELECT
  TO anon, authenticated
  USING (is_enabled = TRUE OR public.is_owner_admin());

CREATE POLICY "Only owner can manage banners"
  ON public.banners FOR ALL
  TO authenticated
  USING (public.is_owner_admin())
  WITH CHECK (public.is_owner_admin());

-- 8. Customer Enquiries (Public INSERT only; Owner-only SELECT/UPDATE/DELETE)
CREATE TABLE IF NOT EXISTS public.enquiries (
  id TEXT PRIMARY KEY DEFAULT ('enq-' || substr(md5(random()::text), 1, 8)),
  customer_name TEXT NOT NULL CHECK (char_length(customer_name) BETWEEN 2 AND 100),
  mobile_number TEXT NOT NULL CHECK (char_length(mobile_number) BETWEEN 10 AND 20),
  service_name TEXT NOT NULL DEFAULT 'General Enquiry',
  message TEXT NOT NULL DEFAULT '' CHECK (char_length(message) <= 1000),
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Completed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status_created ON public.enquiries(status, created_at DESC);

ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can submit enquiry"
  ON public.enquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'New');

CREATE POLICY "Only owner can read enquiries"
  ON public.enquiries FOR SELECT
  TO authenticated
  USING (public.is_owner_admin());

CREATE POLICY "Only owner can update enquiries"
  ON public.enquiries FOR UPDATE
  TO authenticated
  USING (public.is_owner_admin())
  WITH CHECK (public.is_owner_admin());

CREATE POLICY "Only owner can delete enquiries"
  ON public.enquiries FOR DELETE
  TO authenticated
  USING (public.is_owner_admin());

-- 9. Supabase Storage Bucket (Logo, Banners, Service Icons/Images, Gallery)
INSERT INTO storage.buckets (id, name, public)
VALUES ('csc-media', 'csc-media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public can view csc-media"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'csc-media');

CREATE POLICY "Only owner can upload to csc-media"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'csc-media' AND public.is_owner_admin());

CREATE POLICY "Only owner can update csc-media"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'csc-media' AND public.is_owner_admin());

CREATE POLICY "Only owner can delete csc-media"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'csc-media' AND public.is_owner_admin());

-- 10. Enable Realtime for Live Updates
ALTER PUBLICATION supabase_realtime ADD TABLE public.services;
ALTER PUBLICATION supabase_realtime ADD TABLE public.service_categories;
ALTER PUBLICATION supabase_realtime ADD TABLE public.business_information;
ALTER PUBLICATION supabase_realtime ADD TABLE public.website_settings;
ALTER PUBLICATION supabase_realtime ADD TABLE public.social_links;
ALTER PUBLICATION supabase_realtime ADD TABLE public.banners;
