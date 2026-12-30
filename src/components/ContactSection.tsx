import React, { useEffect, useState } from "react";
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
} from "lucide-react";
import type { ServiceItem, SiteContent } from "../types";
import { buildTelUrl, buildWhatsAppUrl } from "../utils/whatsapp";

interface ContactSectionProps {
  siteContent: SiteContent;
  services: ServiceItem[];
  preselectedService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  siteContent,
  services,
  preselectedService,
}) => {
  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (preselectedService) {
      setServiceName(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitted(false);

    if (customerName.trim().length < 2) {
      setError("कृपया तुमचे पूर्ण नाव प्रविष्ट करा.");
      return;
    }
    const digits = mobileNumber.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("कृपया वैध १०-अंकी मोबाईल नंबर प्रविष्ट करा.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: customerName.trim(),
          mobileNumber: mobileNumber.trim(),
          serviceName: serviceName || "General Enquiry",
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "चौकशी पाठवताना अडचण आली.");
      }

      setSubmitted(true);
      setCustomerName("");
      setMobileNumber("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "कृपया पुन्हा प्रयत्न करा.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    siteContent.whatsappNumber,
    serviceName || undefined
  );
  const telUrl = buildTelUrl(siteContent.contactNumber);

  return (
    <section id="contact" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1D63ED]">
            Contact Us
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
            संपर्क साधा आणि केंद्राला भेट द्या
          </h2>
          <p className="mt-3 text-base text-slate-600">
            कोणत्याही सरकारी किंवा ऑनलाइन सेवेच्या माहितीसाठी खालील फॉर्म भरा किंवा थेट कॉल / WhatsApp करा.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Info + Google Map */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-extrabold text-[#0B2545]">
                {siteContent.businessName} — {siteContent.marathiName}
              </h3>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1D63ED]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400">
                      पत्ता (Address)
                    </div>
                    <p className="mt-0.5 text-sm font-semibold leading-relaxed text-slate-800">
                      {siteContent.addressMr}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400">
                      मोबाईल / WhatsApp
                    </div>
                    <p className="mt-0.5 text-base font-extrabold text-[#0B2545]">
                      {siteContent.contactNumber}
                    </p>
                  </div>
                </div>

                {siteContent.businessTimings && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase text-slate-400">
                        वेळ (Timings)
                      </div>
                      <p className="mt-0.5 text-sm font-semibold text-slate-700">
                        {siteContent.businessTimings}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={telUrl}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0B2545] px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
                >
                  <Phone className="h-4 w-4" />
                  <span>Click to Call</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-600"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href={siteContent.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-[#0B2545] transition hover:bg-slate-100 sm:w-auto"
                >
                  <Navigation className="h-4 w-4 text-[#F97316]" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Location & Google Maps Card */}
            <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-[#0B2545] to-[#13386B] p-6 text-white shadow-sm sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-amber-300">
                    <MapPin className="h-3.5 w-3.5" />
                    Kothrud, Pune – 411038
                  </span>
                  <h4 className="mt-3 text-lg font-extrabold text-white">
                    आशिष गार्डन समोर, कोथरूड डी.पी. रोड
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">
                    {siteContent.addressMr}
                  </p>
                </div>
              </div>

              <a
                href={siteContent.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F97316] to-amber-500 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-105"
              >
                <Navigation className="h-4 w-4" />
                <span>Google Maps वर लोकेशन पहा (Get Directions)</span>
              </a>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="text-xl font-extrabold text-[#0B2545]">
                ऑनलाइन चौकशी फॉर्म (Enquiry Form)
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                तुमची माहिती भरा, आम्ही लवकरच तुमच्याशी संपर्क साधू.
              </p>

              {submitted && (
                <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-900">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="text-sm font-bold">
                        तुमची चौकशी यशस्वीरित्या नोंदवली गेली आहे!
                      </p>
                      <p className="mt-1 text-xs text-emerald-800">
                        लवकरच आमच्या केंद्रावरून तुम्हाला कॉल येईल. त्वरित संवादासाठी खालील WhatsApp बटणाचा वापर करू शकता.
                      </p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>आताच WhatsApp वर मेसेज करा</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="mt-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-700">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    तुमचे नाव (Customer Name) *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="उदा. राहुल पाटील"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-[#1D63ED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    मोबाईल नंबर (Mobile Number) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="उदा. 9823889924"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-[#1D63ED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    हवी असलेली सेवा (Required Service)
                  </label>
                  <select
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-[#1D63ED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  >
                    <option value="">सेवा निवडा (Select a Service)</option>
                    {services.map((s) => (
                      <option key={s.id} value={`${s.nameEn} - ${s.nameMr}`}>
                        {s.nameMr} ({s.nameEn})
                      </option>
                    ))}
                    <option value="Other Service">इतर सेवा (Other)</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700">
                    संदेश (Message)
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="तुमच्या कामाबद्दल थोडक्यात माहिती लिहा..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-[#1D63ED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B2545] to-[#1D63ED] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/20 transition hover:opacity-95 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? "पाठवत आहे..." : "चौकशी पाठवा (Submit Enquiry)"}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
