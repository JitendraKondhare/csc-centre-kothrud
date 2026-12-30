import React, { useMemo, useState } from "react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  X,
  CheckCircle2,
  MessageCircle,
  Phone,
  Layers,
} from "lucide-react";
import type { ServiceCategory, ServiceItem } from "../types";
import { ServiceCard } from "./ServiceCard";
import { buildTelUrl, buildWhatsAppUrl } from "../utils/whatsapp";

interface ServicesSectionProps {
  categories: ServiceCategory[];
  services: ServiceItem[];
  whatsappNumber: string;
  contactNumber: string;
  onSelectServiceForContact?: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  categories,
  services,
  whatsappNumber,
  contactNumber,
  onSelectServiceForContact,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [digitalExpanded, setDigitalExpanded] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Exclude liaison category here because it has its own prominent section
  const catalogueCategories = useMemo(
    () => categories.filter((c) => !c.isLiaison).sort((a, b) => a.order - b.order),
    [categories]
  );

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services
      .filter((s) => s.categoryId !== "liaison")
      .filter((s) => (activeCategory === "all" ? true : s.categoryId === activeCategory))
      .filter((s) => {
        if (!q) return true;
        return (
          s.nameMr.toLowerCase().includes(q) ||
          s.nameEn.toLowerCase().includes(q) ||
          s.descriptionMr.toLowerCase().includes(q) ||
          s.descriptionEn.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.order - b.order);
  }, [services, activeCategory, searchQuery]);

  return (
    <section id="services" className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1D63ED]">
            <Layers className="h-3.5 w-3.5" />
            Our Services Catalogue
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
            आमच्या सर्व शासकीय व डिजिटल सेवा
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            व्यवसाय नोंदणी, नागरिक कागदपत्रे, महसूल विभाग व ऑनलाइन सेवांसाठी एकाच ठिकाणी संपूर्ण सहाय्य.
            कोणत्याही सेवेच्या कार्डवरील <strong className="text-emerald-700">WhatsApp वर विचारा</strong> बटणावर क्लिक करा.
          </p>
        </div>

        {/* Search & Category Tabs */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="सेवा शोधा... (उदा. Shop Act, PAN Card, Passport, गॅझेट, भाडेकरार, ७/१२)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pr-10 pl-11 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1D63ED] focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                activeCategory === "all"
                  ? "bg-[#0B2545] text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              सर्व सेवा (All)
            </button>
            {catalogueCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  if (cat.isExpandable) setDigitalExpanded(true);
                }}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  activeCategory === cat.id
                    ? "bg-[#1D63ED] text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat.code}. {cat.nameMr}
              </button>
            ))}
          </div>
        </div>

        {/* Categories & Cards */}
        <div className="mt-12 space-y-14">
          {catalogueCategories
            .filter((cat) => (activeCategory === "all" ? true : cat.id === activeCategory))
            .map((category) => {
              const catServices = filteredServices.filter(
                (s) => s.categoryId === category.id
              );
              if (catServices.length === 0) return null;

              const isExpandable = Boolean(category.isExpandable) && activeCategory === "all" && !searchQuery;
              const isOpen = !isExpandable || digitalExpanded;

              return (
                <div key={category.id} className="scroll-mt-24">
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0B2545] to-[#1D63ED] text-sm font-extrabold text-white">
                          {category.code}
                        </span>
                        <h3 className="text-xl font-extrabold text-[#0B2545] sm:text-2xl">
                          {category.nameMr}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#0D9488]">
                        {category.nameEn}
                      </p>
                      <p className="mt-1.5 text-sm text-slate-600">
                        {category.descriptionMr}
                      </p>
                    </div>

                    {isExpandable && (
                      <button
                        type="button"
                        onClick={() => setDigitalExpanded(!digitalExpanded)}
                        className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-[#1D63ED] transition hover:bg-blue-100 sm:text-sm"
                      >
                        <span>
                          {digitalExpanded
                            ? "इतर डिजिटल सेवा लपवा"
                            : `इतर डिजिटल सेवा पहा (${catServices.length})`}
                        </span>
                        {digitalExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    )}
                  </div>

                  {isOpen ? (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {catServices.map((service) => (
                        <ServiceCard
                          key={service.id}
                          service={service}
                          whatsappNumber={whatsappNumber}
                          onMoreInfo={setSelectedService}
                        />
                      ))}
                    </div>
                  ) : (
                    <div
                      onClick={() => setDigitalExpanded(true)}
                      className="cursor-pointer rounded-2xl border border-dashed border-blue-300 bg-white p-6 text-center transition hover:border-blue-500 hover:bg-blue-50/40"
                    >
                      <p className="text-sm font-bold text-[#0B2545]">
                        Online Form Filling, Document Scanning, Printing & Photocopy, PDF Creation, DigiLocker इ. {catServices.length} सेवा पाहण्यासाठी क्लिक करा
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#1D63ED]">
                        सेवा यादी उघडा <ChevronDown className="h-4 w-4" />
                      </span>
                    </div>
                  )}
                </div>
              );
            })}

          {filteredServices.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-bold text-slate-700">
                तुमच्या शोधानुसार कोणतीही सेवा सापडली नाही.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="mt-3 rounded-xl bg-[#1D63ED] px-4 py-2 text-xs font-bold text-white"
              >
                सर्व सेवा दाखवा
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 rounded-full bg-slate-100 p-2 text-slate-500 hover:bg-slate-200 hover:text-slate-800"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#0D9488]">
              {selectedService.nameEn}
            </span>
            <h3 className="mt-2 text-2xl font-extrabold text-[#0B2545]">
              {selectedService.nameMr}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {selectedService.descriptionMr}
            </p>
            {selectedService.descriptionEn && (
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                {selectedService.descriptionEn}
              </p>
            )}

            {selectedService.documentsRequired?.length > 0 && (
              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <h4 className="text-sm font-extrabold text-[#0B2545]">
                  आवश्यक कागदपत्रे (प्राथमिक यादी):
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {selectedService.documentsRequired.map((doc, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={buildWhatsAppUrl(
                  whatsappNumber,
                  `${selectedService.nameEn} (${selectedService.nameMr})`,
                  selectedService.whatsappMessage
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#10B981] px-4 py-3 text-sm font-bold text-white shadow-md transition hover:bg-emerald-600"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp वर माहिती घ्या</span>
              </a>

              <a
                href={buildTelUrl(contactNumber)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B2545] px-4 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
            </div>

            {onSelectServiceForContact && (
              <button
                type="button"
                onClick={() => {
                  onSelectServiceForContact(
                    `${selectedService.nameEn} - ${selectedService.nameMr}`
                  );
                  setSelectedService(null);
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-3 w-full rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
              >
                किंवा Contact Form द्वारे चौकशी पाठवा →
              </button>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
