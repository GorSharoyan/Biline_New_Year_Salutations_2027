import { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <footer className="relative z-10 mt-10 w-full bg-white/95 backdrop-blur-sm text-[#4D4D4F] border-t border-slate-200 shrink-0">
      {/* Seamless pine garland border sitting cleanly along the top edge of the footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-9 sm:-top-11 inset-x-0 h-9 sm:h-11 bg-[url('/src/assets/images/christmas_garland_clean.png')] bg-repeat-x bg-bottom bg-[length:auto_100%]"
      />

      {/* Subtle Logobook signature double-ribbon watermark motif */}
      <svg
        viewBox="0 0 220 120"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-full w-auto text-[#BE0347] opacity-[0.05] select-none"
      >
        <path
          d="M220 16 H148 C134 16 126 30 116 44 C106 58 98 70 84 70 H42 C28 70 18 60 18 48 C18 36 28 28 42 28 H94 C106 28 114 18 122 8 H220 Z"
          fill="currentColor"
        />
        <path
          d="M220 62 H166 C152 62 144 76 134 90 C124 104 116 114 102 114 H56 C42 114 32 104 32 92 C32 80 42 72 56 72 H112 C124 72 132 62 140 52 H220 Z"
          fill="currentColor"
        />
      </svg>

      <div className="relative max-w-[1060px] mx-auto px-6 py-7 sm:py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
        {/* Left column: transparent official BI LINE brand mark + social channels */}
        <div className="flex flex-col items-start gap-4">
          {!logoFailed ? (
            <img
              src="/src/assets/images/bi_line_official_transparent.png"
              alt="BI LINE Datacenter Solutions"
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="h-9 sm:h-10 w-auto object-contain select-none"
            />
          ) : (
            <span className="font-display text-xl font-bold tracking-tight text-[#4D4D4F] whitespace-nowrap">
              BI LINE · Datacenter Solutions
            </span>
          )}

          <div className="flex items-center gap-2.5">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="BI LINE on Facebook"
              className="w-9 h-9 rounded-md border border-slate-300 bg-slate-50 hover:border-[#BE0347] hover:bg-[#BE0347] flex items-center justify-center text-[#4D4D4F] hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE0347]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
                <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="BI LINE on LinkedIn"
              className="w-9 h-9 rounded-md border border-slate-300 bg-slate-50 hover:border-[#BE0347] hover:bg-[#BE0347] flex items-center justify-center text-[#4D4D4F] hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE0347]"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
                <path d="M6.9 8.5a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8ZM5.3 19.5h3.2V9.8H5.3v9.7Zm5.2-9.7h3.1v1.3h.1c.4-.8 1.5-1.6 3.1-1.6 3.3 0 3.9 2.2 3.9 5v5h-3.2v-4.4c0-1.1 0-2.4-1.5-2.4s-1.7 1.2-1.7 2.3v4.5h-3.2V9.8Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right column: official BI LINE contact details */}
        <address className="not-italic flex flex-col gap-3 text-sm font-medium text-[#4D4D4F]">
          <a
            href="tel:+37410578825"
            className="inline-flex items-center gap-3 hover:text-[#BE0347] transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE0347]"
          >
            <Phone className="w-5 h-5 text-[#BE0347] shrink-0" aria-hidden="true" />
            <span className="tabular-nums whitespace-nowrap">(010) 57-88-25</span>
          </a>

          <a
            href="mailto:info@bi-line.am"
            className="inline-flex items-center gap-3 hover:text-[#BE0347] transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE0347]"
          >
            <Mail className="w-5 h-5 text-[#BE0347] shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">info@bi-line.am</span>
          </a>

          <div className="inline-flex items-center gap-3 text-[#4D4D4F]">
            <MapPin className="w-5 h-5 text-[#BE0347] shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">50 Khanjyan, Yerevan</span>
          </div>
        </address>
      </div>
    </footer>
  );
}
