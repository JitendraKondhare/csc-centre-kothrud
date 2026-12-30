import React from "react";
import { Award, Users, Building2, CheckCircle2 } from "lucide-react";
import type { SiteContent } from "../types";

interface AboutSectionProps {
  siteContent: SiteContent;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ siteContent }) => {
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B2545] via-[#13386B] to-[#0D9488] p-8 text-white shadow-xl">
            <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
              <Building2 className="h-7 w-7 text-amber-300" />
            </div>
            <h3 className="text-2xl font-extrabold">{siteContent.businessName}</h3>
            <p className="mt-1 text-base font-bold text-amber-300">
              {siteContent.marathiName}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-200">
              {siteContent.addressMr}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6">
              <div className="rounded-2xl bg-white/10 p-4">
                <Users className="h-5 w-5 text-teal-300" />
                <div className="mt-2 text-sm font-bold">नागरिक व विद्यार्थी</div>
                <div className="text-xs text-slate-300">Citizens & Students</div>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <Award className="h-5 w-5 text-amber-300" />
                <div className="mt-2 text-sm font-bold">व्यवसाय व मालमत्ता</div>
                <div className="text-xs text-slate-300">Business & Property</div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <span className="inline-block rounded-full bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1D63ED]">
            About Our CSC Centre
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
            {siteContent.aboutHeadlineMr}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-slate-700">
            {siteContent.aboutDescriptionMr}
          </p>

          <p className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
            {siteContent.aboutDescriptionEn}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              "कोथरूड, पुणे मधील सहज पोहोचता येणारे केंद्र",
              "स्पष्ट व अचूक कागदपत्र मार्गदर्शन",
              "व्यावसायिक व घरगुती सर्व सेवा एकाच ठिकाणी",
              "WhatsApp आणि फोनवर त्वरित प्रतिसाद",
            ].map((point) => (
              <div key={point} className="flex items-center gap-2.5 text-sm font-semibold text-slate-700">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0D9488]" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
