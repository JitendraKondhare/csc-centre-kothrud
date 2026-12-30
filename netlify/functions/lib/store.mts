import { getStore } from "@netlify/blobs";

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
}

export interface AdminUserRecord {
  email: string;
  passwordHash: string;
  salt: string;
  updatedAt: string;
}

const STORE_NAME = "csc-centre-data";
const MEDIA_STORE_NAME = "csc-centre-media";

export function getDataStore() {
  return getStore({ name: STORE_NAME, consistency: "strong" });
}

export function getMediaStore() {
  return getStore({ name: MEDIA_STORE_NAME, consistency: "strong" });
}

export const DEFAULT_CATEGORIES: ServiceCategory[] = [
  {
    id: "business",
    key: "business",
    code: "A",
    nameEn: "Business Registration Services",
    nameMr: "व्यवसाय नोंदणी सेवा",
    descriptionMr: "नवीन दुकान, व्यवसाय, MSME आणि फूड लायसन्ससाठी संपूर्ण ऑनलाइन नोंदणी सहाय्य.",
    descriptionEn: "End-to-end registration and documentation support for shops, MSMEs, and food businesses.",
    order: 1,
  },
  {
    id: "government",
    key: "government",
    code: "B",
    nameEn: "Government Documentation Services",
    nameMr: "शासकीय कागदपत्रे व ऑनलाइन अर्ज सेवा",
    descriptionMr: "पॅन कार्ड, पासपोर्ट, राजपत्र (गॅझेट), पोलीस व्हेरिफिकेशन आणि ऑनलाइन भाडेकरार सेवा.",
    descriptionEn: "Reliable assistance for PAN Card, Passport, Gazette, Police Verification, and Rent Agreements.",
    order: 2,
  },
  {
    id: "revenue",
    key: "revenue",
    code: "C",
    nameEn: "Revenue & Maharashtra Government Services",
    nameMr: "महसूल व महाराष्ट्र शासन (आपले सरकार) सेवा",
    descriptionMr: "महसूल विभागाचे अर्ज, जमीन व मालमत्ता कागदपत्रे, विविध दाखले आणि ऑनलाइन ट्रॅकिंग.",
    descriptionEn: "Revenue department applications, property documentation, certificates, and Aaple Sarkar portal services.",
    order: 3,
  },
  {
    id: "liaison",
    key: "liaison",
    code: "D",
    nameEn: "Government Liaison & Documentation Services",
    nameMr: "शासकीय कार्यालय समन्वय व दस्तऐवज सहाय्य",
    descriptionMr: "विविध शासकीय कार्यालयांशी संबंधित कामांसाठी व्यावसायिक समन्वय आणि कागदपत्र प्रक्रियेबाबत सहाय्य.",
    descriptionEn: "Professional coordination and documentation follow-up support for government offices.",
    order: 4,
    isLiaison: true,
  },
  {
    id: "digital",
    key: "digital",
    code: "E",
    nameEn: "Additional Digital Services",
    nameMr: "इतर डिजिटल व सीएससी सेवा",
    descriptionMr: "फॉर्म भरणे, स्कॅनिंग, प्रिंटिंग, झेरॉक्स, PDF निर्मिती आणि इतर सर्व डिजिटल कामे.",
    descriptionEn: "Online form filling, document scanning, printing, PDF creation, and general digital services.",
    order: 5,
    isExpandable: true,
  },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  // A. BUSINESS REGISTRATION SERVICES
  {
    id: "srv-shop-act",
    categoryId: "business",
    nameEn: "Shop Act Registration",
    nameMr: "शॉप ॲक्ट नोंदणी (गुमास्ता)",
    descriptionMr: "दुकाने व आस्थापनांसाठी महाराष्ट्र शॉप ॲक्ट (Form F / Intimation) ऑनलाइन नोंदणी आणि प्रमाणपत्र सहाय्य.",
    descriptionEn: "Online Maharashtra Shops and Establishments registration and certificate assistance.",
    documentsRequired: ["आधार कार्ड व पॅन कार्ड", "दुकानाचा पत्ता पुरावा / भाडेकरार", "पासपोर्ट फोटो व व्यवसाय माहिती"],
    iconName: "Store",
    whatsappMessage: "नमस्कार, मला Shop Act Registration (शॉप ॲक्ट) या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 1,
    isPopular: true,
  },
  {
    id: "srv-udyam",
    categoryId: "business",
    nameEn: "Udyam Registration",
    nameMr: "उद्यम आधार / MSME नोंदणी",
    descriptionMr: "लघु व मध्यम उद्योगांसाठी अधिकृत Udyam (MSME) नोंदणी, बँक लोन व सरकारी योजनांसाठी उपयुक्त प्रमाणपत्र.",
    descriptionEn: "MSME Udyam registration certificate for businesses, startups, and bank loan eligibility.",
    documentsRequired: ["आधार कार्ड (मोबाईल लिंक आवश्यक)", "पॅन कार्ड", "बँक खाते तपशील व व्यवसायाचा पत्ता"],
    iconName: "Factory",
    whatsappMessage: "नमस्कार, मला Udyam Registration (उद्यम नोंदणी) या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 2,
    isPopular: true,
  },
  {
    id: "srv-fssai",
    categoryId: "business",
    nameEn: "FSSAI Registration",
    nameMr: "फूड लायसन्स (FSSAI)",
    descriptionMr: "हॉटेल, कॅफे, किराणा दुकान, क्लाऊड किचन व अन्न व्यवसायांसाठी FSSAI बेसिक किंवा स्टेट लायसन्स अर्ज सहाय्य.",
    descriptionEn: "Food license (FSSAI) registration and renewal assistance for food businesses.",
    documentsRequired: ["आधार कार्ड व पॅन कार्ड", "पासपोर्ट फोटो", "व्यवसायाच्या जागेचा पुरावा"],
    iconName: "UtensilsCrossed",
    whatsappMessage: "नमस्कार, मला FSSAI Registration (फूड लायसन्स) या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 3,
  },
  {
    id: "srv-biz-docs",
    categoryId: "business",
    nameEn: "Business Documentation",
    nameMr: "व्यवसाय कागदपत्रे तयारी",
    descriptionMr: "नवीन किंवा चालू व्यवसायासाठी आवश्यक करारपत्रे, अर्ज, घोषणापत्रे आणि दस्तऐवज तयार करण्यास सहाय्य.",
    descriptionEn: "Preparation of business declarations, applications, and compliance documentation.",
    documentsRequired: ["व्यवसाय मालकाचे ओळखपत्र", "संबंधित व्यवसायाचा तपशील"],
    iconName: "Briefcase",
    whatsappMessage: "नमस्कार, मला Business Documentation या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 4,
  },
  {
    id: "srv-biz-reg-assist",
    categoryId: "business",
    nameEn: "Business Registration Assistance",
    nameMr: "व्यवसाय नोंदणी मार्गदर्शन",
    descriptionMr: "प्रोप्रायटरशिप, पार्टनरशिप किंवा स्टार्टअपसाठी योग्य व्यवसाय नोंदणी प्रक्रियेबाबत संपूर्ण मार्गदर्शन.",
    descriptionEn: "Guidance and documentation support for new business setup and registrations.",
    documentsRequired: ["ओळख व पत्त्याचा पुरावा", "व्यवसाय स्वरूप माहिती"],
    iconName: "Building2",
    whatsappMessage: "नमस्कार, मला Business Registration Assistance या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 5,
  },
  {
    id: "srv-gst-assist",
    categoryId: "business",
    nameEn: "GST-related Assistance",
    nameMr: "GST संबंधित सहाय्य",
    descriptionMr: "GST नोंदणीसाठी कागदपत्रे तपासणी, ऑनलाइन अर्ज व प्रोफाइल अपडेट संबंधित प्राथमिक सहाय्य.",
    descriptionEn: "Documentation support and online application assistance for GST registration and updates.",
    documentsRequired: ["पॅन कार्ड व आधार कार्ड", "व्यवसाय जागेचा वीजबिल / भाडेकरार", "बँक कॅन्सल चेक"],
    iconName: "Receipt",
    whatsappMessage: "नमस्कार, मला GST-related Assistance या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 6,
  },

  // B. GOVERNMENT DOCUMENTATION SERVICES
  {
    id: "srv-pan",
    categoryId: "government",
    nameEn: "PAN Card",
    nameMr: "पॅन कार्ड (नवीन / दुरुस्ती)",
    descriptionMr: "नवीन पॅन कार्ड अर्ज, नावात किंवा जन्मतारखेत दुरुस्ती, हरवलेले पॅन कार्ड रिप्रिंट व आधार लिंक सहाय्य.",
    descriptionEn: "New PAN card application, correction, reprint, and Aadhaar-PAN linking assistance.",
    documentsRequired: ["आधार कार्ड", "२ पासपोर्ट साईज फोटो", "जन्मतारखेचा पुरावा"],
    iconName: "CreditCard",
    whatsappMessage: "नमस्कार, मला PAN Card (पॅन कार्ड) या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 7,
    isPopular: true,
  },
  {
    id: "srv-passport",
    categoryId: "government",
    nameEn: "Passport Application",
    nameMr: "पासपोर्ट अर्ज व अपॉइंटमेंट",
    descriptionMr: "नवीन पासपोर्ट, पासपोर्ट रिन्यूअल, तत्काळ अर्ज, फॉर्म भरणे आणि PSK अपॉइंटमेंट बुकिंग सहाय्य.",
    descriptionEn: "Fresh passport, renewal, Tatkal online form submission, and appointment scheduling.",
    documentsRequired: ["आधार कार्ड व पॅन कार्ड", "जन्म दाखला / १०वी गुणपत्रिका", "पत्त्याचा पुरावा"],
    iconName: "Plane",
    whatsappMessage: "नमस्कार, मला Passport Application (पासपोर्ट) या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 8,
    isPopular: true,
  },
  {
    id: "srv-gazette",
    categoryId: "government",
    nameEn: "Gazette Notification",
    nameMr: "राजपत्र / गॅझेट (नाव बदल)",
    descriptionMr: "नाव बदल, आडनाव बदल, जन्मतारीख किंवा धर्म बदल यासाठी महाराष्ट्र शासन राजपत्र (Gazette) ऑनलाइन अर्ज.",
    descriptionEn: "Maharashtra Government Gazette application for name change, spelling correction, and notifications.",
    documentsRequired: ["आधार कार्ड व पॅन कार्ड", "जुने व नवीन नाव पुरावा / प्रतिज्ञापत्र", "पासपोर्ट फोटो"],
    iconName: "ScrollText",
    whatsappMessage: "नमस्कार, मला Gazette Notification (राजपत्र / गॅझेट) या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 9,
    isPopular: true,
  },
  {
    id: "srv-police-ver",
    categoryId: "government",
    nameEn: "Police Verification",
    nameMr: "पोलीस व्हेरिफिकेशन (PCC)",
    descriptionMr: "नोकरी, भाडेकरू, पासपोर्ट किंवा चारित्र्य पडताळणीसाठी महाराष्ट्र पोलीस पोर्टलवर ऑनलाइन अर्ज सहाय्य.",
    descriptionEn: "Online application assistance for Police Clearance Certificate (PCC) and tenant/job verification.",
    documentsRequired: ["आधार कार्ड", "पत्त्याचा पुरावा", "पासपोर्ट फोटो व कंपनी/संस्था पत्र"],
    iconName: "ShieldCheck",
    whatsappMessage: "नमस्कार, मला Police Verification (पोलीस व्हेरिफिकेशन) या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 10,
  },
  {
    id: "srv-rent-agreement",
    categoryId: "government",
    nameEn: "Online Rent Agreement",
    nameMr: "ऑनलाइन भाडेकरार (Leave & License)",
    descriptionMr: "घर व दुकानासाठी नोंदणीकृत (Registered) ई-भाडेकरार, बायोमेट्रिक पडताळणी व ड्राफ्ट तयार करून देण्याची सुविधा.",
    descriptionEn: "Registered online Leave & License rent agreement drafting, e-stamp, and biometric coordination.",
    documentsRequired: ["घरमालक व भाडेकरू आधार व पॅन कार्ड", "२ साक्षीदारांचे आधार कार्ड", "Index-II / लाईट बिल"],
    iconName: "FileSignature",
    whatsappMessage: "नमस्कार, मला Online Rent Agreement (ऑनलाइन भाडेकरार) या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 11,
    isPopular: true,
  },
  {
    id: "srv-doc-prep",
    categoryId: "government",
    nameEn: "Document Preparation",
    nameMr: "कागदपत्र संकलन व फॉरमॅटिंग",
    descriptionMr: "विविध सरकारी व खाजगी अर्जांसाठी आवश्यक कागदपत्रांची पडताळणी, टायपिंग आणि संच तयार करणे.",
    descriptionEn: "Checking, organizing, typing, and preparing complete document sets for applications.",
    documentsRequired: ["संबंधित अर्जाची माहिती", "मूळ ओळखपत्रे"],
    iconName: "FileCheck2",
    whatsappMessage: "नमस्कार, मला Document Preparation या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 12,
  },
  {
    id: "srv-online-app-assist",
    categoryId: "government",
    nameEn: "Online Application Assistance",
    nameMr: "ऑनलाइन अर्ज सहाय्य",
    descriptionMr: "नोकरी, शिष्यवृत्ती, परीक्षा, प्रवेश किंवा शासकीय पोर्टलवरील सर्व प्रकारचे ऑनलाइन अर्ज अचूक भरून देणे.",
    descriptionEn: "Accurate online form filling for exams, scholarships, jobs, and citizen portals.",
    documentsRequired: ["आवश्यक शैक्षणिक / वैयक्तिक कागदपत्रे", "फोटो व सही"],
    iconName: "Laptop",
    whatsappMessage: "नमस्कार, मला Online Application Assistance या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 13,
  },

  // C. REVENUE AND MAHARASHTRA GOVERNMENT SERVICES
  {
    id: "srv-revenue-dept",
    categoryId: "revenue",
    nameEn: "Revenue Department Services",
    nameMr: "महसूल विभागाची कामे",
    descriptionMr: "७/१२ उतारा, ८अ उतारा, फेरफार, उत्पन्न/रहिवासी दाखले व तहसील कार्यालयाशी संबंधित ऑनलाइन अर्ज.",
    descriptionEn: "7/12 extract, 8A, mutation entries, income/domicile certificates, and tehsil applications.",
    documentsRequired: ["आधार कार्ड", "गट नंबर / सर्व्हे नंबर माहिती", "संबंधित जुने उतारे"],
    iconName: "Landmark",
    whatsappMessage: "नमस्कार, मला Revenue Department Services (महसूल विभागाची कामे) या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 14,
  },
  {
    id: "srv-mah-online-apps",
    categoryId: "revenue",
    nameEn: "Online Government Applications",
    nameMr: "शासकीय ऑनलाइन अर्ज",
    descriptionMr: "महाराष्ट्र शासनाच्या विविध विभागांतील योजना व प्रमाणपत्रांसाठी ऑनलाइन अर्ज सादर करण्याचे सहाय्य.",
    descriptionEn: "Online submission of Maharashtra state government scheme and department applications.",
    documentsRequired: ["आधार कार्ड", "रेशन कार्ड / रहिवासी पुरावा", "योजनेनुसार कागदपत्रे"],
    iconName: "Globe",
    whatsappMessage: "नमस्कार, मला Online Government Applications या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 15,
  },
  {
    id: "srv-land-property",
    categoryId: "revenue",
    nameEn: "Land and Property Related Documentation Assistance",
    nameMr: "जमीन व मालमत्ता कागदपत्रे सहाय्य",
    descriptionMr: "प्रॉपर्टी कार्ड, Index-II, ७/१२, बोजा नोंद/कमी करणे व मालमत्ता संबंधित ऑनलाइन दस्तऐवज सहाय्य.",
    descriptionEn: "Property card, Index-II, 7/12, and land/property documentation support.",
    documentsRequired: ["मालमत्ता तपशील (CTS / सर्व्हे नंबर)", "मालकाचे ओळखपत्र"],
    iconName: "MapPinned",
    whatsappMessage: "नमस्कार, मला Land and Property Related Documentation Assistance या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 16,
  },
  {
    id: "srv-certificates",
    categoryId: "revenue",
    nameEn: "Certificates Application Assistance",
    nameMr: "दाखले व प्रमाणपत्र अर्ज सहाय्य",
    descriptionMr: "उत्पन्नाचा दाखला, रहिवासी (Domicile), जात प्रमाणपत्र, नॉन-क्रिमीलेअर व वय/राष्ट्रीयत्व दाखला अर्ज.",
    descriptionEn: "Income, Domicile, Caste, Non-Creamy Layer, Age & Nationality certificate applications.",
    documentsRequired: ["आधार कार्ड व रेशन कार्ड", "शाळा सोडल्याचा दाखला (LC)", "तलाठी/स्वयंघोषणापत्र"],
    iconName: "Award",
    whatsappMessage: "नमस्कार, मला Certificates Application Assistance या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 17,
  },
  {
    id: "srv-govt-portals",
    categoryId: "revenue",
    nameEn: "Government Portal Services",
    nameMr: "शासकीय पोर्टल सेवा",
    descriptionMr: "महाडीबीटी (MahaDBT), महाभुलेख, ई-महाभूमी, लाडकी बहीण, वयोश्री व इतर शासकीय पोर्टल संबंधित सेवा.",
    descriptionEn: "Assistance with MahaDBT, Mahabhulekh, and various state citizen portals.",
    documentsRequired: ["आधार कार्ड (मोबाईल लिंक)", "बँक पासबुक"],
    iconName: "MonitorCheck",
    whatsappMessage: "नमस्कार, मला Government Portal Services या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 18,
  },
  {
    id: "srv-app-tracking",
    categoryId: "revenue",
    nameEn: "Online Document and Application Tracking Assistance",
    nameMr: "अर्ज व दस्तऐवज ट्रॅकिंग सहाय्य",
    descriptionMr: "तुमच्या आधी केलेल्या सरकारी अर्जांची ऑनलाइन स्थिती तपासणे, त्रुटी पूर्तता करणे व प्रमाणपत्र डाउनलोड करणे.",
    descriptionEn: "Checking online application status, resolving queries, and downloading approved certificates.",
    documentsRequired: ["अर्ज क्रमांक (Application ID / Token)", "रजिस्टर्ड मोबाईल नंबर"],
    iconName: "SearchCheck",
    whatsappMessage: "नमस्कार, मला Online Document and Application Tracking Assistance या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 19,
  },
  {
    id: "srv-aaple-sarkar",
    categoryId: "revenue",
    nameEn: "Other Available Aaple Sarkar Services",
    nameMr: "इतर आपले सरकार सेवा",
    descriptionMr: "आपले सरकार पोर्टलवरील उपलब्ध सर्व नागरी सेवा, तक्रार निवारण व ऑनलाइन अर्ज सहाय्य.",
    descriptionEn: "All other citizen-centric services available on the Aaple Sarkar Maharashtra portal.",
    documentsRequired: ["आधार कार्ड व मोबाईल नंबर", "सेवेनुसार आवश्यक कागदपत्रे"],
    iconName: "Layers",
    whatsappMessage: "नमस्कार, मला Other Available Aaple Sarkar Services या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 20,
  },

  // D. LIAISON AND GOVERNMENT OFFICE WORK
  {
    id: "srv-msedcl",
    categoryId: "liaison",
    nameEn: "MSEDCL / Maharashtra State Electricity Distribution Company",
    nameMr: "महावितरण (MSEDCL) संबंधित कामे",
    descriptionMr: "नवीन वीज कनेक्शन, नाव बदल (Name Transfer), लोड वाढवणे व बिलासंबंधी कागदपत्र प्रक्रिया समन्वय सहाय्य.",
    descriptionEn: "Documentation and coordination assistance for new meter, name change, and load change with MSEDCL.",
    documentsRequired: ["जुने वीजबिल / ग्राहक क्रमांक", "मालकी हक्क / भाडेकरार पुरावा", "आधार कार्ड"],
    iconName: "Zap",
    whatsappMessage: "नमस्कार, मला MSEDCL (महावितरण संबंधित कामे) या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 21,
  },
  {
    id: "srv-pmc",
    categoryId: "liaison",
    nameEn: "PMC – Pune Municipal Corporation Services",
    nameMr: "पुणे महानगरपालिका (PMC) संबंधित कामे",
    descriptionMr: "प्रॉपर्टी टॅक्स नाव बदल, जन्म-मृत्यू नोंदणी, व्यवसाय परवाना व मनपा संबंधित कागदपत्र प्रक्रिया सहाय्य.",
    descriptionEn: "Assistance with PMC property tax transfer, birth/death certificates, and municipal documentation.",
    documentsRequired: ["Index-II / मालमत्ता कर पावती", "ओळखपत्र", "संबंधित अर्ज"],
    iconName: "Building",
    whatsappMessage: "नमस्कार, मला PMC – Pune Municipal Corporation संबंधित कामे या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 22,
  },
  {
    id: "srv-liaison-revenue",
    categoryId: "liaison",
    nameEn: "Revenue Department Liaison",
    nameMr: "महसूल विभागाशी संबंधित कामे",
    descriptionMr: "तहसील, तलाठी, मंडळ अधिकारी आणि प्रांत कार्यालयातील कागदपत्र प्रक्रिया व समन्वयासाठी सहाय्य.",
    descriptionEn: "Documentation preparation and coordination assistance for Revenue Department offices.",
    documentsRequired: ["जमीन/मालमत्ता उतारे", "आधार कार्ड व अर्ज"],
    iconName: "FileSpreadsheet",
    whatsappMessage: "नमस्कार, मला Revenue Department (महसूल विभागाशी संबंधित कामे) या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 23,
  },
  {
    id: "srv-office-coord",
    categoryId: "liaison",
    nameEn: "Government Office Coordination",
    nameMr: "शासकीय कार्यालय समन्वय सहाय्य",
    descriptionMr: "विविध शासकीय कार्यालयांमधील प्रलंबित कागदपत्रे, फाइल सादरीकरण व प्रक्रियेबाबत व्यावसायिक समन्वय.",
    descriptionEn: "Professional coordination for document submission and procedural guidance across offices.",
    documentsRequired: ["अर्ज फाइल व संदर्भ क्रमांक", "ओळखपत्र"],
    iconName: "Users",
    whatsappMessage: "नमस्कार, मला Government Office Coordination या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 24,
  },
  {
    id: "srv-doc-followup",
    categoryId: "liaison",
    nameEn: "Documentation and Application Follow-up",
    nameMr: "कागदपत्र व अर्ज पाठपुरावा सहाय्य",
    descriptionMr: "अर्जातील त्रुटी दूर करणे, कागदपत्रांची पूर्तता करणे आणि अर्जाचा नियमित पाठपुरावा करण्यास सहाय्य.",
    descriptionEn: "Structured follow-up and query resolution for submitted documentation and applications.",
    documentsRequired: ["अर्ज पावती", "आवश्यक पूरक कागदपत्रे"],
    iconName: "ClipboardCheck",
    whatsappMessage: "नमस्कार, मला Documentation and Application Follow-up या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 25,
  },
  {
    id: "srv-other-liaison",
    categoryId: "liaison",
    nameEn: "Other Liaison Services",
    nameMr: "इतर शासकीय समन्वय सेवा",
    descriptionMr: "इतर कोणत्याही शासकीय किंवा निमशासकीय कार्यालयातील कागदपत्र प्रक्रियेबाबत सल्ला व समन्वय सहाय्य.",
    descriptionEn: "Custom liaison and documentation assistance for other government/semi-government procedures.",
    documentsRequired: ["कामाचे स्वरूप व उपलब्ध कागदपत्रे"],
    iconName: "Handshake",
    whatsappMessage: "नमस्कार, मला Other Liaison Services या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 26,
  },

  // E. ADDITIONAL DIGITAL SERVICES
  {
    id: "srv-form-filling",
    categoryId: "digital",
    nameEn: "Online Form Filling",
    nameMr: "ऑनलाइन फॉर्म भरणे",
    descriptionMr: "स्पर्धा परीक्षा, कॉलेज प्रवेश, भरती आणि सर्व प्रकारचे ऑनलाइन फॉर्म अचूकपणे भरून देणे.",
    descriptionEn: "Accurate online form filling for exams, admissions, recruitment, and portals.",
    documentsRequired: ["शैक्षणिक कागदपत्रे", "फोटो व सही"],
    iconName: "FileEdit",
    whatsappMessage: "नमस्कार, मला Online Form Filling या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 27,
  },
  {
    id: "srv-scanning",
    categoryId: "digital",
    nameEn: "Document Scanning",
    nameMr: "कागदपत्रे स्कॅनिंग",
    descriptionMr: "उच्च दर्जाचे (High-DPI) कलर आणि ब्लॅक अँड व्हाइट स्कॅनिंग, पोर्टल साईझनुसार इमेज सेटिंग.",
    descriptionEn: "High-resolution document scanning and size optimization for online uploads.",
    documentsRequired: ["मूळ कागदपत्रे"],
    iconName: "ScanLine",
    whatsappMessage: "नमस्कार, मला Document Scanning या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 28,
  },
  {
    id: "srv-printing",
    categoryId: "digital",
    nameEn: "Printing and Photocopy",
    nameMr: "प्रिंटिंग आणि झेरॉक्स",
    descriptionMr: "रंगीत व ब्लॅक अँड व्हाइट प्रिंटआउट, आधार/पॅन लॅमिनेशन, पासपोर्ट फोटो प्रिंट आणि झेरॉक्स सुविधा.",
    descriptionEn: "Color/B&W printing, photocopying, lamination, and document binding.",
    documentsRequired: ["फाइल / पेनड्राईव्ह / WhatsApp वर डॉक्युमेंट"],
    iconName: "Printer",
    whatsappMessage: "नमस्कार, मला Printing and Photocopy या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 29,
  },
  {
    id: "srv-pdf-creation",
    categoryId: "digital",
    nameEn: "PDF Creation",
    nameMr: "PDF तयार करणे व कॉम्प्रेस करणे",
    descriptionMr: "अनेक कागदपत्रांची एकत्रीत PDF बनवणे, PDF साईझ कमी (Compress) करणे व फॉरमॅट रूपांतरण.",
    descriptionEn: "Merging, compressing, converting, and formatting PDF files as per portal requirements.",
    documentsRequired: ["इमेजेस किंवा मूळ कागदपत्रे"],
    iconName: "FileText",
    whatsappMessage: "नमस्कार, मला PDF Creation या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 30,
  },
  {
    id: "srv-online-apps-dig",
    categoryId: "digital",
    nameEn: "Online Applications",
    nameMr: "इतर ऑनलाइन अर्ज",
    descriptionMr: "ई-मेल आयडी तयार करणे, तिकीट बुकिंग, ऑनलाइन पेमेंट व दैनंदिन इंटरनेट आधारित कामे.",
    descriptionEn: "General online applications, portal registrations, and digital assistance.",
    documentsRequired: ["आवश्यक तपशील"],
    iconName: "MousePointerClick",
    whatsappMessage: "नमस्कार, मला Online Applications या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 31,
  },
  {
    id: "srv-digital-docs",
    categoryId: "digital",
    nameEn: "Digital Documentation",
    nameMr: "डिजिटल दस्तऐवज सेवा",
    descriptionMr: "डिजिलॉकर (DigiLocker) सेटअप, ई-केवायसी (e-KYC), बायोमेट्रिक व डिजिटल सिग्नेचर संबंधित सहाय्य.",
    descriptionEn: "DigiLocker setup, e-KYC, and digital documentation management.",
    documentsRequired: ["आधार कार्ड व मोबाईल"],
    iconName: "FolderCheck",
    whatsappMessage: "नमस्कार, मला Digital Documentation या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 32,
  },
  {
    id: "srv-other-csc",
    categoryId: "digital",
    nameEn: "Other CSC and Digital Services",
    nameMr: "इतर सर्व सीएससी व डिजिटल सेवा",
    descriptionMr: "वर नमूद न केलेल्या कोणत्याही ऑनलाइन, संगणकीय किंवा सीएससी संबंधित कामांसाठी थेट संपर्क साधा.",
    descriptionEn: "Contact us for any other CSC, online portal, or computer documentation service.",
    documentsRequired: ["कामाचा तपशील"],
    iconName: "Sparkles",
    whatsappMessage: "नमस्कार, मला Other CSC and Digital Services या सेवेसंबंधी अधिक माहिती जाणून घ्यायची आहे. कृपया माहिती द्यावी.",
    isActive: true,
    order: 33,
  },
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  businessName: "CSC CENTRE",
  marathiName: "आपले सरकार सेवा केंद्र",
  logoUrl: "",
  heroHeadlineMr: "आपल्या सर्व सरकारी आणि ऑनलाइन सेवांसाठी एक विश्वासार्ह केंद्र!",
  heroHeadlineEn: "Your Trusted Digital Service & Documentation Centre",
  heroDescriptionMr:
    "सरकारी कागदपत्रे, ऑनलाइन अर्ज, व्यवसाय नोंदणी, महसूल सेवा आणि विविध शासकीय कार्यालयांशी संबंधित कामांसाठी एकाच ठिकाणी सोयीस्कर सेवा.",
  aboutHeadlineMr: "आपले सरकार सेवा केंद्र – कोथरूड, पुणे",
  aboutDescriptionMr:
    "कोथरूड, पुणे येथील आमचे CSC Centre (आपले सरकार सेवा केंद्र) नागरिक, विद्यार्थी, व्यावसायिक, दुकानदार, ज्येष्ठ नागरिक आणि मालमत्ताधारक यांना सर्व सरकारी कागदपत्रे, ऑनलाइन अर्ज, व्यवसाय नोंदणी, महसूल सेवा आणि शासकीय कार्यालयांशी संबंधित कामांसाठी विश्वासार्ह व सुलभ सहाय्य पुरवते. आमचे उद्दिष्ट प्रत्येक नागरिकाचे दस्तऐवज आणि ऑनलाइन काम सोपे, अचूक आणि वेळेत पूर्ण करणे हे आहे.",
  aboutDescriptionEn:
    "Our CSC Centre provides convenient assistance for government documentation, online applications, business registrations, revenue-related services and liaison work. Our objective is to make digital and documentation services accessible, convenient and organized for individuals, families and businesses.",
  contactNumber: "+91 9823889924",
  whatsappNumber: "919823889924",
  email: "info@csccentrekothrud.in",
  addressMr: "गगनगिरी कॉलनी, आशिष गार्डन समोर, कोथरूड डी.पी. रोड, पुणे, महाराष्ट्र – 411038.",
  addressEn: "Gagangiri Colony, Opposite Ashish Garden, Kothrud D.P. Road, Pune, Maharashtra – 411038.",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=18.5018128,73.8027906&z=17&output=embed",
  googleMapsDirectionsUrl:
    "https://maps.app.goo.gl/UuYjgZqXc8guBWJV9",
  businessTimings: "सोमवार ते शनिवार (माहितीसाठी कॉल / WhatsApp करा)",
  footerTaglineMr: "कोथरूड, पुणे मधील विश्वासार्ह डिजिटल आणि शासकीय कागदपत्र सहाय्य केंद्र.",
  socialLinks: {
    facebook: "",
    instagram: "",
    youtube: "",
  },
};

export const DEFAULT_BANNERS: BannerItem[] = [
  {
    id: "banner-1",
    titleMr: "व्यवसाय नोंदणी, पॅन, पासपोर्ट, भाडेकरार व महसूल सेवा एकाच छताखाली!",
    titleEn: "Fast & Reliable Documentation Assistance in Kothrud, Pune",
    subtitleMr: "कोणत्याही सेवेसाठी थेट WhatsApp वर कागदपत्रांची यादी मिळवा.",
    ctaText: "WhatsApp वर विचारा",
    ctaLink: "https://wa.me/919823889924",
    isEnabled: true,
    accentColor: "navy",
  },
];

export const DEFAULT_SEO: SeoSettings = {
  title: "CSC CENTRE | आपले सरकार सेवा केंद्र – कोथरूड, पुणे",
  metaDescription:
    "CSC Centre (आपले सरकार सेवा केंद्र) कोथरूड, पुणे – शॉप ॲक्ट, उद्यम नोंदणी, पॅन कार्ड, पासपोर्ट, गॅझेट, ऑनलाइन भाडेकरार, महसूल व विविध शासकीय कार्यालयांशी संबंधित कामांसाठी विश्वासार्ह सेवा केंद्र.",
  keywords:
    "CSC Centre in Kothrud Pune, आपले सरकार सेवा केंद्र कोथरूड, Online Services in Kothrud, Shop Act Registration Pune, Udyam Registration Pune, Passport Assistance Kothrud, PAN Card Services Pune, Online Rent Agreement Pune, Gazette Services Pune, Revenue Services Kothrud, Government Documentation Services Pune",
  ogImageUrl: "",
  ogTitle: "CSC CENTRE | आपले सरकार सेवा केंद्र – कोथरूड, पुणे",
  ogDescription:
    "सरकारी कागदपत्रे, ऑनलाइन अर्ज, व्यवसाय नोंदणी, महसूल सेवा आणि विविध शासकीय कार्यालयांशी संबंधित कामांसाठी कोथरूड, पुणे येथील विश्वासार्ह सेवा केंद्र.",
};

export async function getCategories(): Promise<ServiceCategory[]> {
  const store = getDataStore();
  const data = await store.get("categories", { type: "json" });
  if (!data) {
    await store.setJSON("categories", DEFAULT_CATEGORIES);
    return DEFAULT_CATEGORIES;
  }
  return data as ServiceCategory[];
}

export async function getServices(): Promise<ServiceItem[]> {
  const store = getDataStore();
  const data = await store.get("services", { type: "json" });
  if (!data) {
    await store.setJSON("services", DEFAULT_SERVICES);
    return DEFAULT_SERVICES;
  }
  return data as ServiceItem[];
}

export async function saveServices(services: ServiceItem[]): Promise<void> {
  const store = getDataStore();
  await store.setJSON("services", services);
}

export async function getSiteContent(): Promise<SiteContent> {
  const store = getDataStore();
  const data = await store.get("siteContent", { type: "json" });
  if (!data) {
    await store.setJSON("siteContent", DEFAULT_SITE_CONTENT);
    return DEFAULT_SITE_CONTENT;
  }
  return data as SiteContent;
}

export async function saveSiteContent(content: SiteContent): Promise<void> {
  const store = getDataStore();
  await store.setJSON("siteContent", content);
}

export async function getBanners(): Promise<BannerItem[]> {
  const store = getDataStore();
  const data = await store.get("banners", { type: "json" });
  if (!data) {
    await store.setJSON("banners", DEFAULT_BANNERS);
    return DEFAULT_BANNERS;
  }
  return data as BannerItem[];
}

export async function saveBanners(banners: BannerItem[]): Promise<void> {
  const store = getDataStore();
  await store.setJSON("banners", banners);
}

export async function getSeoSettings(): Promise<SeoSettings> {
  const store = getDataStore();
  const data = await store.get("seo", { type: "json" });
  if (!data) {
    await store.setJSON("seo", DEFAULT_SEO);
    return DEFAULT_SEO;
  }
  return data as SeoSettings;
}

export async function saveSeoSettings(seo: SeoSettings): Promise<void> {
  const store = getDataStore();
  await store.setJSON("seo", seo);
}

export async function getEnquiries(): Promise<EnquiryItem[]> {
  const store = getDataStore();
  const data = await store.get("enquiries", { type: "json" });
  if (!data) {
    return [];
  }
  return data as EnquiryItem[];
}

export async function saveEnquiries(enquiries: EnquiryItem[]): Promise<void> {
  const store = getDataStore();
  await store.setJSON("enquiries", enquiries);
}
