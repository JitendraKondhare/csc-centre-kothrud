import React from "react";

interface LogoProps {
  logoUrl?: string;
  businessName: string;
  marathiName: string;
  light?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  logoUrl,
  businessName,
  marathiName,
  light = false,
}) => {
  return (
    <div className="flex items-center gap-3">
      {logoUrl ? (
        <img
          src={logoUrl}
          alt={businessName}
          className="h-11 w-11 rounded-xl object-cover shadow-sm ring-1 ring-slate-200"
        />
      ) : (
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B2545] via-[#1D4ED8] to-[#0D9488] shadow-md shadow-blue-900/20">
          <svg
            viewBox="0 0 40 40"
            className="h-7 w-7"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="7" y="6" width="20" height="26" rx="3.5" fill="white" fillOpacity="0.95" />
            <path d="M12 13H22" stroke="#0B2545" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M12 18.5H22" stroke="#1D63ED" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M12 24H18" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="28" cy="27" r="7.5" fill="#F97316" stroke="white" strokeWidth="2" />
            <path
              d="M24.8 27.1L27 29.3L31.4 24.9"
              stroke="white"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
      <div className="leading-tight">
        <div
          className={`text-base sm:text-lg font-extrabold tracking-tight ${
            light ? "text-white" : "text-[#0B2545]"
          }`}
        >
          {businessName}
        </div>
        <div
          className={`text-xs sm:text-sm font-semibold ${
            light ? "text-amber-300" : "text-[#0D9488]"
          }`}
        >
          {marathiName}
        </div>
      </div>
    </div>
  );
};
