-- ============================================================================
-- CSC CENTRE (आपले सरकार सेवा केंद्र) - Supabase Schema & Strict RLS Policies
-- ============================================================================
-- Run this in Supabase SQL Editor.
-- IMPORTANT: Disable "Enable email signup" in Supabase Auth > Providers > Email
-- after creating the single owner user!

-- 1. Single Owner Administrator Table (Max 1 row enforced)
CREATE TABLE IF NOT EXISTS public.owner_admins (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.owner_admins ENABLE ROW LEVEL SECURITY;

-- Helper function: returns true ONLY if current authenticated user is the single owner
CREATE OR REPLACE FUNCTION public.is_owner_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.owner_admins
    WHERE id = 1 AND user_id = auth.uid()
  );
$$;

-- Owner admins table policy: only the owner can view their own row; nobody can insert/update/delete via API
CREATE POLICY "Owner can read own record"
  ON public.owner_admins FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- 2. Service Categories
CREATE TABLE IF NOT EXISTS public.categories (
  id TEXT PRIMARY KEY,
  key TEXT NOT NULL,
  code TEXT NOT NULL,
  name_en TEXT NOT NULL,
  name_mr TEXT NOT NULL,
  description_mr TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_expandable BOOLEAN NOT NULL DEFAULT FALSE,
  is_liaison BOOLEAN NOT NULL DEFAULT FALSE
);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read categories"
  ON public.categories FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Only owner can insert categories"
  ON public.categories FOR INSERT
  TO authenticated
  WITH CHECK (public.is_owner_admin());

CREATE POLICY "Only owner can update categories"
  ON public.categories FOR UPDATE
  TO authenticated
  USING (public.is_owner_admin())
  WITH CHECK (public.is_owner_admin());

CREATE POLICY "Only owner can delete categories"
  ON public.categories FOR DELETE
  TO authenticated
  USING (public.is_owner_admin());

-- 3. Services
CREATE TABLE IF NOT EXISTS public.services (
  id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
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
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read active services"
  ON public.services FOR SELECT
  TO anon, authenticated
  USING (is_active = TRUE OR public.is_owner_admin());

CREATE POLICY "Only owner can insert services"
  ON public.services FOR INSERT
  TO authenticated
  WITH CHECK (public.is_owner_admin());

CREATE POLICY "Only owner can update services"
  ON public.services FOR UPDATE
  TO authenticated
  USING (public.is_owner_admin())
  WITH CHECK (public.is_owner_admin());

CREATE POLICY "Only owner can delete services"
  ON public.services FOR DELETE
  TO authenticated
  USING (public.is_owner_admin());

-- 4. Customer Enquiries (Public INSERT only; Owner-only SELECT/UPDATE/DELETE)
CREATE TABLE IF NOT EXISTS public.enquiries (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL CHECK (char_length(customer_name) BETWEEN 2 AND 100),
  mobile_number TEXT NOT NULL CHECK (char_length(mobile_number) BETWEEN 10 AND 20),
  service_name TEXT NOT NULL DEFAULT 'General Enquiry',
  message TEXT NOT NULL DEFAULT '' CHECK (char_length(message) <= 1000),
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Completed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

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

-- 5. Site Content (Single row id=1)
CREATE TABLE IF NOT EXISTS public.site_content (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read site content"
  ON public.site_content FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Only owner can modify site content"
  ON public.site_content FOR ALL
  TO authenticated
  USING (public.is_owner_admin())
  WITH CHECK (public.is_owner_admin());

-- 6. Banners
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

-- 7. SEO Settings (Single row id=1)
CREATE TABLE IF NOT EXISTS public.seo_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.seo_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read seo settings"
  ON public.seo_settings FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Only owner can modify seo settings"
  ON public.seo_settings FOR ALL
  TO authenticated
  USING (public.is_owner_admin())
  WITH CHECK (public.is_owner_admin());

-- 8. Supabase Storage Bucket for Service Images & Logo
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

-- 9. Enable Realtime for Live Website Updates
ALTER PUBLICATION supabase_realtime ADD TABLE public.services;
ALTER PUBLICATION supabase_realtime ADD TABLE public.site_content;
ALTER PUBLICATION supabase_realtime ADD TABLE public.banners;
ALTER PUBLICATION supabase_realtime ADD TABLE public.seo_settings;
