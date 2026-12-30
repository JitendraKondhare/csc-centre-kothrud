export type ServiceCategoryId =
  | "business"
  | "government"
  | "revenue"
  | "liaison"
  | "digital";

export interface ServiceCategory {
  id: ServiceCategoryId;
  key: ServiceCategoryId;
  code: string;
  nameEn: string;
  nameMr: string;
  descriptionMr: string;
  descriptionEn: string;
  order: number;
  isExpandable?: boolean;
  isLiaison?: boolean;
}

export interface ServiceItem {
  id: string;
  categoryId: ServiceCategoryId;
  nameEn: string;
  nameMr: string;
  descriptionMr: string;
  descriptionEn: string;
  documentsRequired: string[];
  iconName: string;
  imageUrl?: string;
  whatsappMessage: string;
  isActive: boolean;
  order: number;
  isPopular?: boolean;
}

export type EnquiryStatus = "New" | "Contacted" | "Completed";

export interface EnquiryItem {
  id: string;
  customerName: string;
  mobileNumber: string;
  serviceName: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
  updatedAt: string;
}

export interface BannerItem {
  id: string;
  titleMr: string;
  titleEn: string;
  subtitleMr: string;
  ctaText: string;
  ctaLink: string;
  imageUrl?: string;
  isEnabled: boolean;
  accentColor: "navy" | "emerald" | "saffron" | "blue";
}

export interface SiteContent {
  businessName: string;
  marathiName: string;
  logoUrl?: string;
  heroHeadlineMr: string;
  heroHeadlineEn: string;
  heroDescriptionMr: string;
  aboutHeadlineMr: string;
  aboutDescriptionMr: string;
  aboutDescriptionEn: string;
  contactNumber: string;
  whatsappNumber: string;
  email: string;
  addressMr: string;
  addressEn: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  businessTimings: string;
  footerTaglineMr: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
  };
}

export interface SeoSettings {
  title: string;
  metaDescription: string;
  keywords: string;
  ogImageUrl?: string;
  ogTitle: string;
  ogDescription: string;
  gaMeasurementId?: string;
  googleSiteVerification?: string;
}

export interface PublicSiteData {
  categories: ServiceCategory[];
  services: ServiceItem[];
  siteContent: SiteContent;
  banners: BannerItem[];
  seo: SeoSettings;
}

export interface AdminOverviewStats {
  totalEnquiries: number;
  newEnquiries: number;
  totalServices: number;
  activeServices: number;
  recentEnquiries: EnquiryItem[];
}
