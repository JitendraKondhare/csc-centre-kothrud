import React, { useState } from "react";
import { Building2, ShieldAlert, X, CheckCircle2, MessageCircle } from "lucide-react";
import type { ServiceItem } from "../types";
import { ServiceCard } from "./ServiceCard";
import { buildWhatsAppUrl } from "../utils/whatsapp";

interface LiaisonSectionProps {
  services: ServiceItem[];
  whatsappNumber: string;
}

export const LiaisonSection: React.FC<LiaisonSectionProps> = ({
  services,
  whatsappNumber,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const liaisonServices = services
    .filter((s) => s.categoryId === "liaison")
    .sort((a, b) => a.order - b.order);

  if (liaisonServices.length === 0) return null;

  return (
    <section
      id="liaison"
      className="relative overflow-hidden bg-gradient-to-br from-[#0B2545] via-[#102E57] to-[#0B2545] py-16 text-white sm:py-24"
    >
      <div className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#F97316]/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#0D9488]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Building2 className="h-3.5 w-3.5" />
            Category D • Liaison & Office Coordination
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
            Government Liaison & Documentation Services
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-200 sm:text-lg">
            विविध शासकीय कार्यालयांशी संबंधित कामांसाठी व्यावसायिक समन्वय आणि कागदपत्र प्रक्रियेबाबत सहाय्य.
          </p>
        </div>

        {/* Clear Independent Assistance Disclaimer */}
        <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100 sm:flex sm:items-start sm:gap-3 sm:text-sm">
          <ShieldAlert className="mb-2 h-5 w-5 shrink-0 text-amber-400 sm:mt-0.5 sm:mb-0" />
          <div>
            <strong className="text-amber-300">महत्त्वाची सूचना:</strong> या सर्व सेवा स्वतंत्र
            दस्तऐवज तयारी आणि कार्यालयीन समन्वय सहाय्य (Independent Documentation & Liaison Assistance)
            आहेत. आम्ही कोणतीही सरकारी मंजुरीची हमी देत नाही किंवा अधिकृत शासकीय विभागाचे प्रतिनिधित्व करत नाही.
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {liaisonServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              whatsappNumber={whatsappNumber}
              onMoreInfo={setSelectedService}
              variant="liaison"
            />
          ))}
        </div>
      </div>

      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl bg-white p-6 text-slate-900 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close"
              className="absolute top-4 right-4 rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200"
            >
              <X className="h-5 w-5" />
            </button>
            <span className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-800">
              {selectedService.nameEn}
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-[#0B2545]">
              {selectedService.nameMr}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {selectedService.descriptionMr}
            </p>
            {selectedService.documentsRequired?.length > 0 && (
              <div className="mt-4 rounded-2xl bg-slate-50 p-4">
                <h4 className="text-sm font-bold text-[#0B2545]">आवश्यक कागदपत्रे:</h4>
                <ul className="mt-2 space-y-1.5">
                  {selectedService.documentsRequired.map((doc, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <a
              href={buildWhatsAppUrl(
                whatsappNumber,
                `${selectedService.nameEn} (${selectedService.nameMr})`,
                selectedService.whatsappMessage
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-3 text-sm font-bold text-white shadow-md hover:bg-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp वर संपर्क साधा</span>
            </a>
          </div>
        </div>
      )}
    </section>
  );
};
