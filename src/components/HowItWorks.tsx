import React from "react";
import { Search, MessageCircle, FileCheck2, MapPinCheck } from "lucide-react";

const STEPS = [
  {
    step: "01",
    icon: Search,
    titleEn: "Explore the Required Service",
    titleMr: "हवी असलेली सेवा निवडा",
    descMr: "आमच्या सर्व्हिस कॅटलॉगमधून तुम्हाला आवश्यक असलेली सेवा पहा.",
  },
  {
    step: "02",
    icon: MessageCircle,
    titleEn: "Click WhatsApp Enquiry",
    titleMr: "WhatsApp वर चौकशी करा",
    descMr: "सेवेच्या कार्डवरील WhatsApp बटणावर क्लिक करून थेट मेसेज पाठवा.",
  },
  {
    step: "03",
    icon: FileCheck2,
    titleEn: "Discuss Documents and Requirements",
    titleMr: "कागदपत्रे व माहिती समजून घ्या",
    descMr: "आवश्यक कागदपत्रे, प्रक्रिया आणि वेळेची संपूर्ण माहिती मिळवा.",
  },
  {
    step: "04",
    icon: MapPinCheck,
    titleEn: "Visit the Centre or Proceed as Guided",
    titleMr: "केंद्राला भेट द्या किंवा ऑनलाइन प्रक्रिया करा",
    descMr: "कोथरूड केंद्रात भेट देऊन किंवा मार्गदर्शनानुसार तुमचे काम पूर्ण करा.",
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="bg-gradient-to-b from-slate-50 to-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-700">
            How It Works
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
            काम पूर्ण करण्याची ४ सोप्या टप्प्यांची प्रक्रिया
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B2545] to-[#1D63ED] text-white shadow">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-3xl font-black text-slate-200">
                    {s.step}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-[#0B2545]">
                  {s.titleMr}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#0D9488]">
                  {s.titleEn}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {s.descMr}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
