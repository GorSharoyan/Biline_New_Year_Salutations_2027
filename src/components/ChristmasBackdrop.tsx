import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  alpha: number;
  swayPhase: number;
}

export function ChristmasBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    const flakes: Flake[] = [];
    const flakeCount = 70;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < flakeCount; i++) {
      flakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        radius: 1.4 + Math.random() * 2.6,
        speedY: 0.45 + Math.random() * 0.95,
        speedX: (Math.random() - 0.5) * 0.32,
        alpha: 0.4 + Math.random() * 0.5,
        swayPhase: Math.random() * Math.PI * 2,
      });
    }

    let tick = 0;
    const render = () => {
      tick += 0.015;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (const f of flakes) {
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(tick + f.swayPhase) * 0.25;

        if (f.y > window.innerHeight + 10) {
          f.y = -10;
          f.x = Math.random() * window.innerWidth;
        }
        if (f.x > window.innerWidth + 10) {
          f.x = -10;
        } else if (f.x < -10) {
          f.x = window.innerWidth + 10;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#244780] via-[#3464ab] to-[#4b83cf]"
    >
      {/* Warm festive twilight glow */}
      <div className="absolute -top-20 -left-20 w-[440px] h-[440px] rounded-full bg-amber-200/25 blur-3xl" />
      <div className="absolute -top-16 -right-20 w-[420px] h-[420px] rounded-full bg-[#BE0347]/15 blur-3xl" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[620px] h-[320px] rounded-full bg-sky-200/25 blur-3xl" />

      {/* Subtle BI LINE Logobook double-ribbon geometric pattern in corners */}
      <svg
        viewBox="0 0 260 220"
        fill="none"
        aria-hidden="true"
        className="absolute top-16 right-0 w-52 sm:w-72 h-auto text-white opacity-[0.07]"
      >
        <path
          d="M260 12 H188 C170 12 162 28 150 44 C138 60 130 74 112 74 H54 C38 74 28 64 28 50 C28 36 38 26 54 26 H124 C138 26 146 14 156 0 H260 Z"
          fill="currentColor"
        />
        <path
          d="M260 66 H204 C186 66 178 82 166 98 C154 114 146 128 128 128 H70 C54 128 44 118 44 104 C44 90 54 80 70 80 H140 C154 80 162 68 172 54 H260 Z"
          fill="currentColor"
        />
        <path
          d="M260 120 H220 C202 120 194 136 182 152 C170 168 162 182 144 182 H88 C72 182 62 172 62 158 C62 144 72 134 88 134 H158 C172 134 180 122 190 108 H260 Z"
          fill="currentColor"
        />
      </svg>

      {/* Subtle warm golden stars, wireless links & hanging Christmas ornaments */}
      <svg
        viewBox="0 0 1440 280"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="absolute top-16 inset-x-0 w-full h-52 sm:h-60"
      >
        {/* Subtle fiber-optic & wireless link paths framing upper corners */}
        <g stroke="#38BDF8" strokeOpacity="0.22" strokeWidth="1.1" strokeDasharray="3 5">
          <path d="M40 190 L110 155 L220 155 L270 210" />
          <path d="M1170 210 L1220 155 L1330 155 L1400 185" />
          <circle cx="110" cy="155" r="2.4" fill="#38BDF8" fillOpacity="0.4" stroke="none" />
          <circle cx="220" cy="155" r="2.4" fill="#FDE68A" fillOpacity="0.45" stroke="none" />
          <circle cx="1220" cy="155" r="2.4" fill="#FDE68A" fillOpacity="0.45" stroke="none" />
          <circle cx="1330" cy="155" r="2.4" fill="#38BDF8" fillOpacity="0.4" stroke="none" />
        </g>

        {/* Subtle festive starfield */}
        <circle cx="310" cy="48" r="1.8" fill="#FDE68A" fillOpacity="0.6" />
        <circle cx="480" cy="28" r="1.4" fill="#FFFFFF" fillOpacity="0.45" />
        <circle cx="670" cy="54" r="1.6" fill="#FDE68A" fillOpacity="0.55" />
        <circle cx="885" cy="34" r="1.8" fill="#FFFFFF" fillOpacity="0.5" />
        <circle cx="1060" cy="60" r="1.5" fill="#FDE68A" fillOpacity="0.6" />
        <circle cx="1150" cy="26" r="1.4" fill="#FFFFFF" fillOpacity="0.4" />

        {/* Left side ornaments */}
        <line x1="86" y1="0" x2="86" y2="92" stroke="#94A3B8" strokeOpacity="0.65" strokeWidth="1.25" />
        <rect x="81" y="89" width="10" height="5" rx="1.5" fill="#F59E0B" />
        <circle cx="86" cy="114" r="20" fill="#DC2626" />
        <circle cx="79" cy="107" r="4.5" fill="#FCA5A5" fillOpacity="0.6" />

        <line x1="148" y1="0" x2="148" y2="58" stroke="#94A3B8" strokeOpacity="0.65" strokeWidth="1.25" />
        <rect x="144" y="55" width="8" height="4" rx="1" fill="#D97706" />
        <circle cx="148" cy="73" r="14" fill="#F59E0B" />
        <circle cx="143" cy="68" r="3" fill="#FEF3C7" fillOpacity="0.7" />

        <line x1="208" y1="0" x2="208" y2="118" stroke="#CBD5E1" strokeOpacity="0.5" strokeWidth="1" />
        <path
          d="M208 120 L211.5 127.5 L219.5 128.5 L213.5 134 L215 142 L208 138 L201 142 L202.5 134 L196.5 128.5 L204.5 127.5 Z"
          fill="#FBBF24"
        />

        {/* Right side ornaments */}
        <line x1="1244" y1="0" x2="1244" y2="66" stroke="#CBD5E1" strokeOpacity="0.5" strokeWidth="1" />
        <path
          d="M1244 68 L1247 74.5 L1254 75.5 L1249 80.5 L1250.2 87.5 L1244 84 L1237.8 87.5 L1239 80.5 L1234 75.5 L1241 74.5 Z"
          fill="#FBBF24"
        />

        <line x1="1302" y1="0" x2="1302" y2="104" stroke="#94A3B8" strokeOpacity="0.65" strokeWidth="1.25" />
        <rect x="1297" y="101" width="10" height="5" rx="1.5" fill="#F59E0B" />
        <circle cx="1302" cy="124" r="18" fill="#F59E0B" />
        <circle cx="1296" cy="118" r="4" fill="#FEF3C7" fillOpacity="0.7" />

        <line x1="1360" y1="0" x2="1360" y2="72" stroke="#94A3B8" strokeOpacity="0.65" strokeWidth="1.25" />
        <rect x="1356" y="69" width="8" height="4" rx="1" fill="#D97706" />
        <circle cx="1360" cy="88" r="15" fill="#DC2626" />
        <circle cx="1355" cy="83" r="3.5" fill="#FCA5A5" fillOpacity="0.6" />
      </svg>

      {/* Deep winter pine forest + Full DC Infrastructure Row (CRAC Cooling, SAN Storage, Blade Racks, UPS, Routers, Switches) */}
      <svg
        viewBox="0 0 1440 360"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-24 sm:bottom-28 inset-x-0 w-full h-72 sm:h-96"
      >
        {/* Distant moonlit snow ridge */}
        <path
          d="M0 264 Q360 206 740 250 T1440 234 L1440 360 L0 360 Z"
          fill="#3864A8"
        />

        {/* LEFT DC ROW: CRAC Cooling Unit + Wi-Fi Router + UPS + 42U Blade Rack + SAN Storage Array + Core Switch */}
        <g opacity="0.96">
          {/* Overhead fiber cable ladder tray spanning left DC row */}
          <path
            d="M78 112 H392 M78 118 H392"
            stroke="#93C5FD"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          {[96, 136, 176, 216, 256, 296, 336, 376].map((xTick) => (
            <line
              key={`l-tray-${xTick}`}
              x1={xTick}
              y1="112"
              x2={xTick}
              y2="118"
              stroke="#93C5FD"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
          ))}

          {/* Inter-rack fiber & power conduits */}
          <path
            d="M114 252 H122 M168 258 H174 M216 232 H222 M282 204 H288 M348 228 H354"
            stroke="#7DD3FC"
            strokeOpacity="0.65"
            strokeWidth="1.6"
          />

          {/* Precision CRAC Cooling / Chiller Unit with Twin Turbines */}
          <g>
            <rect
              x="68"
              y="188"
              width="46"
              height="108"
              rx="3.5"
              fill="#1A3766"
              stroke="#7DD3FC"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <path d="M68 189 Q91 184 114 189 L112 193 H70 Z" fill="#FFFFFF" fillOpacity="0.85" />
            {/* Upper cooling turbine */}
            <circle cx="91" cy="218" r="14" fill="#13294D" stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx="91" cy="218" r="4" fill="#38BDF8" fillOpacity="0.7" />
            <path d="M91 206 V230 M79 218 H103 M82 209 L100 227 M100 209 L82 227" stroke="#93C5FD" strokeOpacity="0.5" strokeWidth="1" />
            {/* Lower cooling turbine */}
            <circle cx="91" cy="256" r="14" fill="#13294D" stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx="91" cy="256" r="4" fill="#38BDF8" fillOpacity="0.7" />
            <path d="M91 244 V268 M79 256 H103 M82 247 L100 265 M100 247 L82 265" stroke="#93C5FD" strokeOpacity="0.5" strokeWidth="1" />
          </g>

          {/* Dual-Antenna Enterprise Router / Wireless Gateway */}
          <g>
            <rect x="130" y="218" width="3.5" height="32" rx="1.5" fill="#2A4D85" stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="0.9" />
            <rect x="156" y="218" width="3.5" height="32" rx="1.5" fill="#2A4D85" stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="0.9" />
            <path d="M138 212 Q145 206 152 212" stroke="#7DD3FC" strokeOpacity="0.75" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M133 206 Q145 196 157 206" stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M127 200 Q145 186 163 200" stroke="#7DD3FC" strokeOpacity="0.35" strokeWidth="1.1" strokeLinecap="round" />
            <rect
              x="122"
              y="250"
              width="46"
              height="42"
              rx="3"
              fill="#17315C"
              stroke="#7DD3FC"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
            <rect x="128" y="262" width="4" height="4" rx="0.6" fill="#34D399" />
            <rect x="134" y="262" width="4" height="4" rx="0.6" fill="#38BDF8" />
            <rect x="140" y="262" width="4" height="4" rx="0.6" fill="#38BDF8" />
            <rect x="146" y="262" width="4" height="4" rx="0.6" fill="#FDE047" />
            <rect x="152" y="262" width="4" height="4" rx="0.6" fill="#34D399" />
            <circle cx="161" cy="264" r="1.7" fill="#34D399" />
          </g>

          {/* Modular UPS Tower & Battery Bank */}
          <rect
            x="174"
            y="162"
            width="42"
            height="134"
            rx="3.5"
            fill="#1D3D70"
            stroke="#7DD3FC"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <path d="M174 163 Q195 158 216 163 L214 167 H176 Z" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="180" y="176" width="30" height="10" rx="1.5" fill="#132B52" stroke="#7DD3FC" strokeOpacity="0.5" strokeWidth="0.9" />
          <rect x="183" y="179" width="6" height="3" rx="0.5" fill="#34D399" />
          <rect x="191" y="179" width="6" height="3" rx="0.5" fill="#34D399" />
          <rect x="199" y="179" width="6" height="3" rx="0.5" fill="#38BDF8" />
          {[198, 212, 226, 240, 254].map((yPos) => (
            <g key={`l-ups-${yPos}`}>
              <rect x="180" y={yPos} width="30" height="8" rx="1" fill="#152E57" stroke="#60A5FA" strokeOpacity="0.25" strokeWidth="0.8" />
              <circle cx="185" cy={yPos + 4} r="1.3" fill="#34D399" />
            </g>
          ))}

          {/* Tall 42U Compute Blade Server Rack */}
          <rect
            x="222"
            y="120"
            width="60"
            height="176"
            rx="3.5"
            fill="#183463"
            stroke="#93C5FD"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
          <path d="M222 121 Q252 116 282 121 L279 125 H225 Z" fill="#FFFFFF" fillOpacity="0.88" />
          {[134, 150, 166, 182, 198, 214, 230, 246].map((yPos, idx) => (
            <g key={`l-rack1-${yPos}`}>
              <rect
                x="228"
                y={yPos}
                width="48"
                height="11"
                rx="1.5"
                fill="#21447D"
                stroke="#7DD3FC"
                strokeOpacity="0.3"
                strokeWidth="0.8"
              />
              <circle cx="234" cy={yPos + 5.5} r="1.5" fill={idx % 2 === 0 ? '#34D399' : '#38BDF8'} />
              <circle cx="240" cy={yPos + 5.5} r="1.3" fill="#FDE047" />
              <line x1="248" y1={yPos + 5.5} x2="270" y2={yPos + 5.5} stroke="#93C5FD" strokeOpacity="0.45" strokeWidth="1.2" />
            </g>
          ))}

          {/* SAN Disk Storage Array Cabinet (Hot-Swap NVMe/SAS Sleds) */}
          <rect
            x="288"
            y="144"
            width="60"
            height="152"
            rx="3.5"
            fill="#1A3766"
            stroke="#93C5FD"
            strokeOpacity="0.48"
            strokeWidth="1.2"
          />
          <path d="M288 145 Q318 140 348 145 L345 149 H291 Z" fill="#FFFFFF" fillOpacity="0.85" />
          {[158, 182, 206, 230].map((yPos, rowIdx) => (
            <g key={`l-san-${yPos}`}>
              <rect x="294" y={yPos} width="48" height="18" rx="1.5" fill="#132B52" stroke="#7DD3FC" strokeOpacity="0.3" strokeWidth="0.8" />
              {[297, 303, 309, 315, 321, 327, 333].map((xBay, colIdx) => (
                <g key={`l-bay-${yPos}-${xBay}`}>
                  <rect x={xBay} y={yPos + 3} width="4" height="12" rx="0.6" fill="#234885" />
                  <circle
                    cx={xBay + 2}
                    cy={yPos + 5}
                    r="0.9"
                    fill={(rowIdx + colIdx) % 3 === 0 ? '#34D399' : '#38BDF8'}
                  />
                </g>
              ))}
            </g>
          ))}

          {/* Core Managed Network Switch Rack */}
          <rect
            x="354"
            y="176"
            width="46"
            height="120"
            rx="3"
            fill="#1D3D70"
            stroke="#7DD3FC"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <path d="M354 177 Q377 173 400 177 L398 180 H356 Z" fill="#FFFFFF" fillOpacity="0.82" />
          {[188, 204, 220, 236, 252].map((yPos, idx) => (
            <g key={`l-sw-${yPos}`}>
              <rect x="359" y={yPos} width="36" height="10" rx="1.2" fill="#152E57" />
              <rect x="363" y={yPos + 3.5} width="3" height="3" rx="0.5" fill="#38BDF8" />
              <rect x="368" y={yPos + 3.5} width="3" height="3" rx="0.5" fill="#34D399" />
              <rect x="373" y={yPos + 3.5} width="3" height="3" rx="0.5" fill={idx === 1 ? '#FDE047' : '#38BDF8'} />
              <rect x="378" y={yPos + 3.5} width="3" height="3" rx="0.5" fill="#34D399" />
              <rect x="384" y={yPos + 3} width="5" height="4" rx="0.5" fill="#FDE047" fillOpacity="0.85" />
            </g>
          ))}
        </g>

        {/* RIGHT DC ROW: Core Firewall Switch + SAN Storage Array + 42U Blade Rack + UPS + CRAC Cooling + Wireless Router */}
        <g opacity="0.96">
          {/* Overhead fiber cable ladder tray spanning right DC row */}
          <path
            d="M1046 112 H1368 M1046 118 H1368"
            stroke="#93C5FD"
            strokeOpacity="0.45"
            strokeWidth="1.4"
          />
          {[1064, 1104, 1144, 1184, 1224, 1264, 1304, 1344].map((xTick) => (
            <line
              key={`r-tray-${xTick}`}
              x1={xTick}
              y1="112"
              x2={xTick}
              y2="118"
              stroke="#93C5FD"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
          ))}

          <path
            d="M1086 228 H1092 M1152 204 H1158 M1218 214 H1224 M1266 232 H1272 M1318 254 H1326"
            stroke="#7DD3FC"
            strokeOpacity="0.65"
            strokeWidth="1.6"
          />

          {/* Compact Next-Gen Firewall & Core Switch Stack */}
          <g>
            <rect
              x="1040"
              y="180"
              width="46"
              height="116"
              rx="3"
              fill="#1D3D70"
              stroke="#7DD3FC"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <path d="M1040 181 Q1063 177 1086 181 L1084 184 H1042 Z" fill="#FFFFFF" fillOpacity="0.82" />
            {[192, 208, 224, 240, 256].map((yPos, idx) => (
              <g key={`r-fw-${yPos}`}>
                <rect x="1045" y={yPos} width="36" height="10" rx="1.2" fill="#152E57" />
                <rect x="1049" y={yPos + 3.5} width="3" height="3" rx="0.5" fill="#34D399" />
                <rect x="1054" y={yPos + 3.5} width="3" height="3" rx="0.5" fill="#38BDF8" />
                <rect x="1059" y={yPos + 3.5} width="3" height="3" rx="0.5" fill={idx === 0 ? '#FDE047' : '#38BDF8'} />
                <rect x="1064" y={yPos + 3.5} width="3" height="3" rx="0.5" fill="#34D399" />
                <circle cx="1074" cy={yPos + 5} r="1.5" fill="#FB7185" />
              </g>
            ))}
          </g>

          {/* SAN Disk Storage Array Cabinet */}
          <rect
            x="1092"
            y="144"
            width="60"
            height="152"
            rx="3.5"
            fill="#1A3766"
            stroke="#93C5FD"
            strokeOpacity="0.48"
            strokeWidth="1.2"
          />
          <path d="M1092 145 Q1122 140 1152 145 L1149 149 H1095 Z" fill="#FFFFFF" fillOpacity="0.85" />
          {[158, 182, 206, 230].map((yPos, rowIdx) => (
            <g key={`r-san-${yPos}`}>
              <rect x="1098" y={yPos} width="48" height="18" rx="1.5" fill="#132B52" stroke="#7DD3FC" strokeOpacity="0.3" strokeWidth="0.8" />
              {[1101, 1107, 1113, 1119, 1125, 1131, 1137].map((xBay, colIdx) => (
                <g key={`r-bay-${yPos}-${xBay}`}>
                  <rect x={xBay} y={yPos + 3} width="4" height="12" rx="0.6" fill="#234885" />
                  <circle
                    cx={xBay + 2}
                    cy={yPos + 5}
                    r="0.9"
                    fill={(rowIdx + colIdx) % 3 === 0 ? '#34D399' : '#38BDF8'}
                  />
                </g>
              ))}
            </g>
          ))}

          {/* Tall 42U Compute Server Rack */}
          <rect
            x="1158"
            y="120"
            width="60"
            height="176"
            rx="3.5"
            fill="#183463"
            stroke="#93C5FD"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
          <path d="M1158 121 Q1188 116 1218 121 L1215 125 H1161 Z" fill="#FFFFFF" fillOpacity="0.88" />
          {[134, 150, 166, 182, 198, 214, 230, 246].map((yPos, idx) => (
            <g key={`r-rack2-${yPos}`}>
              <rect
                x="1164"
                y={yPos}
                width="48"
                height="11"
                rx="1.5"
                fill="#21447D"
                stroke="#7DD3FC"
                strokeOpacity="0.3"
                strokeWidth="0.8"
              />
              <circle cx="1170" cy={yPos + 5.5} r="1.5" fill={idx === 2 ? '#FDE047' : '#34D399'} />
              <circle cx="1176" cy={yPos + 5.5} r="1.3" fill="#38BDF8" />
              <line x1="1184" y1={yPos + 5.5} x2="1206" y2={yPos + 5.5} stroke="#93C5FD" strokeOpacity="0.45" strokeWidth="1.2" />
            </g>
          ))}

          {/* Enterprise UPS Power Backup Cabinet */}
          <rect
            x="1224"
            y="162"
            width="42"
            height="134"
            rx="3.5"
            fill="#1D3D70"
            stroke="#7DD3FC"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <path d="M1224 163 Q1245 158 1266 163 L1264 167 H1226 Z" fill="#FFFFFF" fillOpacity="0.85" />
          <rect x="1230" y="176" width="30" height="10" rx="1.5" fill="#132B52" stroke="#7DD3FC" strokeOpacity="0.5" strokeWidth="0.9" />
          <rect x="1233" y="179" width="6" height="3" rx="0.5" fill="#34D399" />
          <rect x="1241" y="179" width="6" height="3" rx="0.5" fill="#34D399" />
          <rect x="1249" y="179" width="6" height="3" rx="0.5" fill="#FDE047" />
          {[198, 212, 226, 240, 254].map((yPos) => (
            <g key={`r-ups-${yPos}`}>
              <rect x="1230" y={yPos} width="30" height="8" rx="1" fill="#152E57" stroke="#60A5FA" strokeOpacity="0.25" strokeWidth="0.8" />
              <circle cx="1235" cy={yPos + 4} r="1.3" fill="#34D399" />
            </g>
          ))}

          {/* Precision CRAC Cooling / Chiller Unit */}
          <g>
            <rect
              x="1272"
              y="188"
              width="46"
              height="108"
              rx="3.5"
              fill="#1A3766"
              stroke="#7DD3FC"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <path d="M1272 189 Q1295 184 1318 189 L1316 193 H1274 Z" fill="#FFFFFF" fillOpacity="0.85" />
            <circle cx="1295" cy="218" r="14" fill="#13294D" stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx="1295" cy="218" r="4" fill="#38BDF8" fillOpacity="0.7" />
            <path d="M1295 206 V230 M1283 218 H1307 M1286 209 L1304 227 M1304 209 L1286 227" stroke="#93C5FD" strokeOpacity="0.5" strokeWidth="1" />
            <circle cx="1295" cy="256" r="14" fill="#13294D" stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx="1295" cy="256" r="4" fill="#38BDF8" fillOpacity="0.7" />
            <path d="M1295 244 V268 M1283 256 H1307 M1286 247 L1304 265 M1304 247 L1286 265" stroke="#93C5FD" strokeOpacity="0.5" strokeWidth="1" />
          </g>

          {/* Enterprise Dual-Antenna Wireless Router / Access Point */}
          <g>
            <rect x="1334" y="218" width="3.5" height="32" rx="1.5" fill="#2A4D85" stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="0.9" />
            <rect x="1360" y="218" width="3.5" height="32" rx="1.5" fill="#2A4D85" stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="0.9" />
            <path d="M1342 212 Q1349 206 1356 212" stroke="#7DD3FC" strokeOpacity="0.75" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M1337 206 Q1349 196 1361 206" stroke="#7DD3FC" strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M1331 200 Q1349 186 1367 200" stroke="#7DD3FC" strokeOpacity="0.35" strokeWidth="1.1" strokeLinecap="round" />
            <rect
              x="1326"
              y="250"
              width="46"
              height="42"
              rx="3"
              fill="#17315C"
              stroke="#7DD3FC"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
            <rect x="1332" y="262" width="4" height="4" rx="0.6" fill="#38BDF8" />
            <rect x="1338" y="262" width="4" height="4" rx="0.6" fill="#34D399" />
            <rect x="1344" y="262" width="4" height="4" rx="0.6" fill="#38BDF8" />
            <rect x="1350" y="262" width="4" height="4" rx="0.6" fill="#FDE047" />
            <circle cx="1363" cy="264" r="1.7" fill="#34D399" />
          </g>
        </g>

        {/* Evergreen pines framing the outer edges */}
        <g fill="#1B4466">
          <polygon points="10,304 42,208 74,304" />
          <polygon points="22,250 42,188 62,250" />

          <polygon points="1366,304 1402,200 1438,304" />
          <polygon points="1380,244 1402,178 1424,244" />
        </g>

        {/* Crisp snow caps on pine peaks */}
        <g fill="#FFFFFF" fillOpacity="0.92">
          <polygon points="42,188 33,212 42,208 51,212" />
          <polygon points="1402,178 1392,204 1402,200 1412,204" />
        </g>

        {/* Warm festive lights on hero pines */}
        <g fill="#FDE047">
          <circle cx="34" cy="238" r="2.4" />
          <circle cx="50" cy="252" r="2.4" />
          <circle cx="30" cy="272" r="2.4" />
          <circle cx="1394" cy="228" r="2.4" />
          <circle cx="1410" cy="246" r="2.4" />
          <circle cx="1388" cy="268" r="2.4" />
        </g>

        {/* Moonlit winter ridge foreground keeping high contrast for controls */}
        <path
          d="M0 302 Q300 264 640 304 T1440 284 L1440 360 L0 360 Z"
          fill="#2B5291"
        />
        <path
          d="M0 302 Q300 264 640 304 T1440 284"
          stroke="#BAE6FD"
          strokeOpacity="0.55"
          strokeWidth="1.6"
        />
      </svg>

      {/* Soft animated snowfall */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
