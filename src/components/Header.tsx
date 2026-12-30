import React, { useState } from "react";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import type { SiteContent } from "../types";
import { buildTelUrl, buildWhatsAppUrl } from "../utils/whatsapp";

interface HeaderProps {
  siteContent: SiteContent;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Liaison Services", href: "#liaison" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Contact Us", href: "#contact" },
];

export const Header: React.FC<HeaderProps> = ({ siteContent }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(siteContent.whatsappNumber);
  const telUrl = buildTelUrl(siteContent.contactNumber);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="focus:outline-none">
          <Logo
            logoUrl={siteContent.logoUrl}
            businessName={siteContent.businessName}
            marathiName={siteContent.marathiName}
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-700 transition-colors hover:text-[#1D63ED]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Enquiry"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200 transition hover:bg-emerald-600 hover:text-white"
            title="WhatsApp वर संपर्क साधा"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
          <a
            href={telUrl}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#0B2545] to-[#1D63ED] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-900/15 transition hover:opacity-95"
          >
            <Phone className="h-4 w-4" />
            <span>Call Now</span>
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href={telUrl}
            aria-label="Call Now"
            className="inline-flex h-9 items-center gap-1 rounded-lg bg-[#1D63ED] px-3 text-xs font-semibold text-white"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-[#1D63ED]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
