import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { buildTelUrl, buildWhatsAppUrl } from "../utils/whatsapp";

interface FloatingButtonsProps {
  whatsappNumber: string;
  contactNumber: string;
}

export const FloatingButtons: React.FC<FloatingButtonsProps> = ({
  whatsappNumber,
  contactNumber,
}) => {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3 sm:right-6 sm:bottom-6">
      <a
        href={buildTelUrl(contactNumber)}
        aria-label="Call CSC Centre"
        title="Call Now"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1D63ED] text-white shadow-lg shadow-blue-600/30 transition hover:scale-110 hover:bg-blue-700 sm:h-13 sm:w-13"
      >
        <Phone className="h-5 w-5" />
      </a>

      <a
        href={buildWhatsAppUrl(whatsappNumber)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        title="WhatsApp Enquiry"
        className="flex h-13 w-13 items-center justify-center rounded-full bg-[#10B981] text-white shadow-lg shadow-emerald-600/35 transition hover:scale-110 hover:bg-emerald-600 sm:h-14 sm:w-14"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
};
