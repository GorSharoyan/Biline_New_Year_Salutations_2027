import { useState } from 'react';

export function Header() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <header className="relative z-20 h-16 w-full bg-white/95 backdrop-blur-sm border-b border-[#BE0347]/20 shrink-0">
      <div className="max-w-[1060px] mx-auto px-6 h-full flex items-center justify-between">
        {!logoFailed ? (
          <img
            src="/src/assets/images/bi_line_official_transparent.png"
            alt="BI LINE Datacenter Solutions"
            referrerPolicy="no-referrer"
            onError={() => setLogoFailed(true)}
            className="h-8 sm:h-9 w-auto object-contain select-none"
          />
        ) : (
          <span className="font-display text-lg font-bold tracking-tight text-[#4D4D4F] whitespace-nowrap">
            BI LINE
          </span>
        )}
      </div>
    </header>
  );
}
