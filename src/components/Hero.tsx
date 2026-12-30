import React from "react";
import {
  ArrowRight,
  MessageCircle,
  Phone,
  ShieldCheck,
  FileCheck2,
  Building2,
  MapPin,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import type { BannerItem, SiteContent } from "../types";
import { buildTelUrl, buildWhatsAppUrl } from "../utils/whatsapp";

interface HeroProps {
  siteContent: SiteContent;
  banners: BannerItem[];
}

export const Hero: React.FC<HeroProps> = ({ siteContent, banners }) => {
  const whatsappUrl = buildWhatsAppUrl(siteContent.whatsappNumber);
  const telUrl = buildTelUrl(siteContent.contactNumber);
  const activeBanner = banners.find((b) => b.isEnabled);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#071931] via-[#0B2545] to-[#0F3D5E] text-white"
    >
      {/* Decorative background orbs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#1D63ED]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#0D9488]/25 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff14_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Optional Admin-managed Announcement Banner */}
      {activeBanner && (
        <div className="relative border-b border-white/10 bg-gradient-to-r from-[#F97316]/95 via-amber-500/95 to-[#F97316]/95 text-slate-950">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 sm:text-sm lg:px-8">
            <div className="flex items-center gap-2 font-bold">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>{activeBanner.titleMr}</span>
              <span className="hidden font-medium text-slate-900/80 md:inline">
                — {activeBanner.subtitleMr}
              </span>
            </div>
            {activeBanner.ctaText && (
              <a
                href={activeBanner.ctaLink || whatsappUrl}
                target={activeBanner.ctaLink?.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[#0B2545] px-3 py-1 text-xs font-bold text-white transition hover:bg-slate-900"
              >
                {activeBanner.ctaText}
                <ArrowRight className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      )}

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
        {/* Left Content */}
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-300 sm:text-sm">
            <MapPin className="h-4 w-4 text-[#F97316]" />
            <span>कोथरूड डी.पी. रोड, पुणे – 411038 | आपले सरकार सेवा केंद्र</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-snug tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.22]">
            {siteContent.heroHeadlineMr}
          </h1>

          <p className="mt-3 text-base font-semibold text-teal-300 sm:text-lg">
            {siteContent.heroHeadlineEn}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {siteContent.heroDescriptionMr}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F97316] to-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:scale-[1.02] hover:brightness-105 sm:text-base"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#10B981] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:scale-[1.02] hover:bg-emerald-500 sm:text-base"
            >
              <MessageCircle className="h-5 w-5" />
              <span>WhatsApp Enquiry</span>
            </a>

            <a
              href={telUrl}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20 sm:text-base"
            >
              <Phone className="h-4 w-4 text-amber-300" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Trust Highlights */}
          <div className="mt-9 grid grid-cols-2 gap-3 border-t border-white/15 pt-6 sm:grid-cols-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>३०+ शासकीय व डिजिटल सेवा</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>तत्काळ WhatsApp सहाय्य</span>
            </div>
            <div className="col-span-2 flex items-center gap-2.5 text-xs sm:col-span-1 sm:text-sm text-slate-200">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>कोथरूड मधील मध्यवर्ती केंद्र</span>
            </div>
          </div>
        </div>

        {/* Right Visual Digital Service Illustration */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            {/* Main Glass Card */}
            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-300">
                    Digital Documentation Hub
                  </p>
                  <h2 className="text-lg font-bold text-white">CSC CENTRE, पुणे</h2>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Online Support
                </span>
              </div>

              {/* Service Tiles Preview */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  { title: "शॉप ॲक्ट / उद्यम", sub: "Business Reg.", color: "from-blue-500 to-indigo-600" },
                  { title: "पॅन / पासपोर्ट", sub: "Citizen Docs", color: "from-emerald-500 to-teal-600" },
                  { title: "ऑनलाइन भाडेकरार", sub: "Rent Agreement", color: "from-orange-500 to-amber-600" },
                  { title: "महसूल व दाखले", sub: "Revenue & Liaison", color: "from-cyan-500 to-blue-600" },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/15 bg-white/10 p-3.5 transition hover:bg-white/15"
                  >
                    <div
                      className={`mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${item.color} text-white shadow`}
                    >
                      <FileCheck2 className="h-4 w-4" />
                    </div>
                    <div className="text-sm font-bold text-white">{item.title}</div>
                    <div className="text-[11px] text-slate-300">{item.sub}</div>
                  </div>
                ))}
              </div>

              {/* Bottom Quick Action Bar */}
              <div className="mt-5 flex items-center justify-between rounded-2xl bg-[#071931]/80 px-4 py-3 ring-1 ring-white/10">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-amber-400" />
                  <span className="text-xs font-medium text-slate-200">
                    कागदपत्रांची अचूक तपासणी व मार्गदर्शन
                  </span>
                </div>
                <Building2 className="h-4 w-4 text-teal-300" />
              </div>
            </div>

            {/* Floating Badges */}
            <div className="animate-float-slow absolute -top-5 -left-4 hidden rounded-2xl border border-white/20 bg-white px-3.5 py-2.5 text-slate-900 shadow-xl sm:flex sm:items-center sm:gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                <MessageCircle className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#0B2545]">WhatsApp मदत</div>
                <div className="text-[10px] font-semibold text-slate-500">+91 9823889924</div>
              </div>
            </div>

            <div className="animate-float-delayed absolute -left-4 -bottom-5 hidden rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 px-3.5 py-2.5 text-slate-900 shadow-xl sm:flex sm:items-center sm:gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-white">
                <FileCheck2 className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-[#0B2545]">आपले सरकार सेवा</div>
                <div className="text-[10px] font-semibold text-orange-700">Kothrud, Pune</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
