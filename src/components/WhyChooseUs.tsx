import React from "react";
import {
  Layers,
  Laptop,
  FileCheck2,
  HeartHandshake,
  MapPin,
  MessageCircle,
} from "lucide-react";

const FEATURES = [
  {
    icon: Layers,
    titleEn: "Multiple Services Under One Roof",
    titleMr: "एकाच छताखाली सर्व सेवा",
    descMr: "व्यवसाय नोंदणी, शासकीय कागदपत्रे, महसूल आणि डिजिटल कामे एकाच ठिकाणी उपलब्ध.",
    color: "from-blue-600 to-indigo-600",
  },
  {
    icon: Laptop,
    titleEn: "Convenient Online Assistance",
    titleMr: "सोयीस्कर ऑनलाइन सहाय्य",
    descMr: "शासकीय पोर्टलवरील अर्ज, फॉर्म भरणे आणि दस्तऐवज अपलोड करण्याचे अचूक काम.",
    color: "from-teal-500 to-emerald-600",
  },
  {
    icon: FileCheck2,
    titleEn: "Professional Documentation Support",
    titleMr: "व्यावसायिक कागदपत्र सहाय्य",
    descMr: "अर्ज करण्यापूर्वी सर्व कागदपत्रांची तपासणी आणि योग्य फॉरमॅटमध्ये संकलन.",
    color: "from-orange-500 to-amber-500",
  },
  {
    icon: HeartHandshake,
    titleEn: "Customer-Friendly Service",
    titleMr: "ग्राहक-स्नेही आणि पारदर्शक सेवा",
    descMr: "विद्यार्थी, ज्येष्ठ नागरिक, व्यावसायिक आणि कुटुंबांसाठी नम्र व स्पष्ट मार्गदर्शन.",
    color: "from-violet-600 to-purple-600",
  },
  {
    icon: MapPin,
    titleEn: "Local Service Centre in Kothrud",
    titleMr: "कोथरूड मधील मध्यवर्ती केंद्र",
    descMr: "कोथरूड डी.पी. रोड, आशिष गार्डन समोर सहज पोहोचता येणारे स्थानिक सेवा केंद्र.",
    color: "from-rose-500 to-pink-600",
  },
  {
    icon: MessageCircle,
    titleEn: "Easy WhatsApp Communication",
    titleMr: "सोपा WhatsApp संवाद",
    descMr: "सेवेची माहिती आणि कागदपत्रांची यादी थेट WhatsApp वर त्वरित मिळवा.",
    color: "from-emerald-500 to-green-600",
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-teal-50 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0D9488]">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
            आमच्या CSC Centre ची वैशिष्ट्ये
          </h2>
          <p className="mt-3 text-base text-slate-600">
            वेळेची बचत, अचूक कागदपत्रे आणि विश्वासार्ह मार्गदर्शनासाठी कोथरूडकरांची पहिली पसंती.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.titleEn}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-lg"
              >
                <div
                  className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-md`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0B2545]">
                  {item.titleMr}
                </h3>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-[#1D63ED]">
                  {item.titleEn}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.descMr}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
