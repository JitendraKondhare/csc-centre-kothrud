import React, { useCallback, useEffect, useState } from "react";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { ServicesSection } from "../components/ServicesSection";
import { LiaisonSection } from "../components/LiaisonSection";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { HowItWorks } from "../components/HowItWorks";
import { AboutSection } from "../components/AboutSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { FloatingButtons } from "../components/FloatingButtons";
import { isSupabaseConfigured, supabase } from "../lib/supabase";
import type { PublicSiteData } from "../types";

export const HomePage: React.FC = () => {
  const [data, setData] = useState<PublicSiteData | null>(null);
  const [loading, setLoading] = useState(true);
  const [preselectedService, setPreselectedService] = useState<string>("");

  const fetchSiteData = useCallback(async () => {
    try {
      const res = await fetch(`/api/public-data?t=${Date.now()}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const json = (await res.json()) as PublicSiteData;
      setData(json);
      if (json.seo?.title) {
        document.title = json.seo.title;
      }
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && json.seo?.metaDescription) {
        metaDesc.setAttribute("content", json.seo.metaDescription);
      }
      const metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords && json.seo?.keywords) {
        metaKeywords.setAttribute("content", json.seo.keywords);
      }
      if (json.seo?.googleSiteVerification) {
        let gsv = document.querySelector('meta[name="google-site-verification"]');
        if (!gsv) {
          gsv = document.createElement("meta");
          gsv.setAttribute("name", "google-site-verification");
          document.head.appendChild(gsv);
        }
        gsv.setAttribute("content", json.seo.googleSiteVerification);
      }
      if (json.seo?.gaMeasurementId && /^G-[A-Z0-9]+$/i.test(json.seo.gaMeasurementId.trim())) {
        const gaId = json.seo.gaMeasurementId.trim();
        if (!document.getElementById("ga4-script")) {
          const s = document.createElement("script");
          s.id = "ga4-script";
          s.async = true;
          s.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
          document.head.appendChild(s);
          const inline = document.createElement("script");
          inline.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`;
          document.head.appendChild(inline);
        }
      }
    } catch (err) {
      console.error("Failed to fetch site data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchSiteData();

    // Live cross-tab updates when owner saves in /admin
    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== "undefined") {
      channel = new BroadcastChannel("csc_site_updates");
      channel.onmessage = () => {
        void fetchSiteData();
      };
    }

    // Revalidate when user returns to tab
    const onFocus = () => {
      void fetchSiteData();
    };
    window.addEventListener("focus", onFocus);

    // Optional Supabase Realtime subscription when configured
    const supaChannel =
      isSupabaseConfigured && supabase
        ? supabase
            .channel("public-site-live")
            .on("postgres_changes", { event: "*", schema: "public", table: "services" }, () => {
              void fetchSiteData();
            })
            .on("postgres_changes", { event: "*", schema: "public", table: "site_content" }, () => {
              void fetchSiteData();
            })
            .on("postgres_changes", { event: "*", schema: "public", table: "banners" }, () => {
              void fetchSiteData();
            })
            .on("postgres_changes", { event: "*", schema: "public", table: "seo_settings" }, () => {
              void fetchSiteData();
            })
            .subscribe()
        : null;

    return () => {
      window.removeEventListener("focus", onFocus);
      channel?.close();
      if (supaChannel && supabase) {
        void supabase.removeChannel(supaChannel);
      }
    };
  }, [fetchSiteData]);

  if (loading || !data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-6">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-[#1D63ED]" />
        <p className="mt-4 text-sm font-bold text-[#0B2545]">
          CSC CENTRE — आपले सरकार सेवा केंद्र लोड होत आहे...
        </p>
      </div>
    );
  }

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${data.siteContent.businessName} - ${data.siteContent.marathiName}`,
    description: data.seo.metaDescription,
    telephone: data.siteContent.contactNumber,
    email: data.siteContent.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "गगनगिरी कॉलनी, आशिष गार्डन समोर, कोथरूड डी.पी. रोड",
      addressLocality: "Pune",
      addressRegion: "MH",
      postalCode: "411038",
      addressCountry: "IN",
    },
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Header siteContent={data.siteContent} />
      <main>
        <Hero siteContent={data.siteContent} banners={data.banners} />
        <ServicesSection
          categories={data.categories}
          services={data.services}
          whatsappNumber={data.siteContent.whatsappNumber}
          contactNumber={data.siteContent.contactNumber}
          onSelectServiceForContact={setPreselectedService}
        />
        <LiaisonSection
          services={data.services}
          whatsappNumber={data.siteContent.whatsappNumber}
        />
        <WhyChooseUs />
        <HowItWorks />
        <AboutSection siteContent={data.siteContent} />
        <ContactSection
          siteContent={data.siteContent}
          services={data.services}
          preselectedService={preselectedService}
        />
      </main>
      <Footer siteContent={data.siteContent} />
      <FloatingButtons
        whatsappNumber={data.siteContent.whatsappNumber}
        contactNumber={data.siteContent.contactNumber}
      />
    </div>
  );
};
