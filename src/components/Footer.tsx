import React from "react";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, MapPin, Lock } from "lucide-react";
import { Logo } from "./Logo";
import type { SiteContent } from "../types";
import { buildTelUrl, buildWhatsAppUrl } from "../utils/whatsapp";

interface FooterProps {
  siteContent: SiteContent;
}

const POPULAR_SERVICES = [
  { label: "Shop Act – शॉप ॲक्ट", service: "Shop Act Registration (शॉप ॲक्ट)" },
  { label: "Udyam – उद्यम नोंदणी", service: "Udyam Registration (उद्यम नोंदणी)" },
  { label: "Passport – पासपोर्ट", service: "Passport Application (पासपोर्ट)" },
  { label: "PAN Card – पॅन कार्ड", service: "PAN Card (पॅन कार्ड)" },
  { label: "Gazette – राजपत्र / गॅझेट", service: "Gazette Notification (राजपत्र / गॅझेट)" },
  { label: "Rent Agreement – भाडेकरार", service: "Online Rent Agreement (ऑनलाइन भाडेकरार)" },
];

export const Footer: React.FC<FooterProps> = ({ siteContent }) => {
  return (
    <footer className="bg-[#071931] text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo
            logoUrl={siteContent.logoUrl}
            businessName={siteContent.businessName}
            marathiName={siteContent.marathiName}
            light
          />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {siteContent.footerTaglineMr}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href="#home" className="hover:text-amber-300">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-amber-300">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-amber-300">
                Services
              </a>
            </li>
            <li>
              <a href="#liaison" className="hover:text-amber-300">
                Liaison Services
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-amber-300">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">
            Popular Services
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {POPULAR_SERVICES.map((item) => (
              <li key={item.label}>
                <a
                  href={buildWhatsAppUrl(siteContent.whatsappNumber, item.service)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">
            Contact
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{siteContent.addressMr}</span>
            </li>
            <li>
              <a
                href={buildTelUrl(siteContent.contactNumber)}
                className="flex items-center gap-2.5 hover:text-white"
              >
                <Phone className="h-4 w-4 text-blue-400" />
                <span>{siteContent.contactNumber}</span>
              </a>
            </li>
            <li>
              <a
                href={buildWhatsAppUrl(siteContent.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-emerald-400"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span>WhatsApp: {siteContent.contactNumber}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 {siteContent.businessName}. All Rights Reserved.</p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-slate-500 transition hover:text-slate-300"
          >
            <Lock className="h-3 w-3" />
            <span>Admin Portal</span>
          </Link>
        </div>
      </div>
    </footer>
  );
};
