import React from "react";
import {
  Store,
  Factory,
  UtensilsCrossed,
  Briefcase,
  Building2,
  Receipt,
  CreditCard,
  Plane,
  ScrollText,
  ShieldCheck,
  FileSignature,
  FileCheck2,
  Laptop,
  Landmark,
  Globe,
  MapPinned,
  Award,
  MonitorCheck,
  SearchCheck,
  Layers,
  Zap,
  Building,
  FileSpreadsheet,
  Users,
  ClipboardCheck,
  Handshake,
  FileEdit,
  ScanLine,
  Printer,
  FileText,
  MousePointerClick,
  FolderCheck,
  Sparkles,
  MessageCircle,
  Info,
  type LucideIcon,
} from "lucide-react";
import type { ServiceItem } from "../types";
import { buildWhatsAppUrl } from "../utils/whatsapp";

const ICON_MAP: Record<string, LucideIcon> = {
  Store,
  Factory,
  UtensilsCrossed,
  Briefcase,
  Building2,
  Receipt,
  CreditCard,
  Plane,
  ScrollText,
  ShieldCheck,
  FileSignature,
  FileCheck2,
  Laptop,
  Landmark,
  Globe,
  MapPinned,
  Award,
  MonitorCheck,
  SearchCheck,
  Layers,
  Zap,
  Building,
  FileSpreadsheet,
  Users,
  ClipboardCheck,
  Handshake,
  FileEdit,
  ScanLine,
  Printer,
  FileText,
  MousePointerClick,
  FolderCheck,
  Sparkles,
};

interface ServiceCardProps {
  service: ServiceItem;
  whatsappNumber: string;
  onMoreInfo: (service: ServiceItem) => void;
  variant?: "default" | "liaison";
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  whatsappNumber,
  onMoreInfo,
  variant = "default",
}) => {
  const Icon = ICON_MAP[service.iconName] || FileText;
  const waUrl = buildWhatsAppUrl(
    whatsappNumber,
    `${service.nameEn} (${service.nameMr})`,
    service.whatsappMessage
  );

  const isLiaison = variant === "liaison";

  return (
    <div
      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${
        isLiaison
          ? "border-amber-200/80 bg-white/95 shadow-md shadow-amber-900/5 hover:border-amber-400"
          : "border-slate-200/90 bg-white shadow-sm hover:border-blue-300"
      }`}
    >
      <div>
        {/* Realistic Visual Header */}
        {service.imageUrl ? (
          <div className="relative h-44 w-full overflow-hidden bg-slate-100">
            <img
              src={service.imageUrl}
              alt={`${service.nameEn} - ${service.nameMr}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />

            <div
              className={`absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-md backdrop-blur-sm ${
                isLiaison
                  ? "bg-[#F97316]/90"
                  : "bg-[#0B2545]/90"
              }`}
            >
              <Icon className="h-4.5 w-4.5" />
            </div>

            {service.isPopular && (
              <span className="absolute top-3 right-3 rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950 shadow">
                लोकप्रिय सेवा
              </span>
            )}
          </div>
        ) : (
          <div className="flex items-start justify-between gap-3 px-5 pt-5">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${
                isLiaison
                  ? "bg-gradient-to-br from-[#F97316] to-amber-500 text-white shadow-md shadow-orange-500/20"
                  : "bg-gradient-to-br from-[#0B2545] to-[#1D63ED] text-white shadow-md shadow-blue-900/15"
              }`}
            >
              <Icon className="h-6 w-6" />
            </div>

            {service.isPopular && (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                लोकप्रिय सेवा
              </span>
            )}
          </div>
        )}

        <div className="p-5 pb-0">
          <h3 className="text-lg font-extrabold leading-snug text-[#0B2545]">
            {service.nameMr}
          </h3>
          <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-[#0D9488]">
            {service.nameEn}
          </p>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            {service.descriptionMr || service.descriptionEn}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 p-5 pt-4 sm:flex-row">
        <button
          type="button"
          onClick={() => onMoreInfo(service)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-[#0B2545] transition hover:bg-slate-100"
        >
          <Info className="h-3.5 w-3.5 text-[#1D63ED]" />
          <span>अधिक माहिती</span>
        </button>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-[1.4] items-center justify-center gap-1.5 rounded-xl bg-[#10B981] px-3 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-600"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp वर विचारा</span>
        </a>
      </div>
    </div>
  );
};
