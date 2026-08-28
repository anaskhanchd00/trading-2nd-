import React from 'react';

interface TradingShieldProps {
  academyTitle?: string;
}

export const TradingShield: React.FC<TradingShieldProps> = ({
  academyTitle = 'LIVE TRADING ACADEMY',
}) => {
  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Outer Neon Glow Aura */}
      <div className="absolute -inset-4 bg-gradient-to-t from-emerald-500/30 via-green-400/20 to-transparent blur-2xl rounded-full pointer-events-none" />

      {/* SVG Shield Crest matching user's image */}
      <div className="relative w-40 h-44 sm:w-44 sm:h-48 flex items-center justify-center shield-glow">
        <svg
          viewBox="0 0 240 260"
          className="w-full h-full filter drop-shadow(0 10px 15px rgba(0,0,0,0.8))"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Chrome / Metallic Border Shield */}
          <path
            d="M120 8 L218 52 C218 135 190 205 120 252 C50 205 22 135 22 52 L120 8 Z"
            fill="url(#shield_metal_bg)"
            stroke="url(#shield_chrome_stroke)"
            strokeWidth="5"
            strokeLinejoin="round"
          />

          {/* Inner Dark Glass Shield */}
          <path
            d="M120 18 L206 58 C206 130 180 194 120 236 C60 194 34 130 34 58 L120 18 Z"
            fill="url(#shield_inner_dark)"
            stroke="#10f46e"
            strokeWidth="2.5"
            strokeOpacity="0.8"
          />

          {/* Cyber Circuit Lines inside shield */}
          <path
            d="M50 85 H90 L105 100 V130"
            stroke="#00e676"
            strokeWidth="1.5"
            strokeOpacity="0.4"
            strokeLinecap="round"
          />
          <circle cx="50" cy="85" r="2.5" fill="#00e676" fillOpacity="0.7" />
          <circle cx="105" cy="130" r="2.5" fill="#00e676" fillOpacity="0.7" />

          <path
            d="M190 85 H150 L135 100 V130"
            stroke="#00e676"
            strokeWidth="1.5"
            strokeOpacity="0.4"
            strokeLinecap="round"
          />
          <circle cx="190" cy="85" r="2.5" fill="#00e676" fillOpacity="0.7" />
          <circle cx="135" cy="130" r="2.5" fill="#00e676" fillOpacity="0.7" />

          {/* Compass / Trading Gauge & Chart Icon in Top Left/Center */}
          <g transform="translate(68, 52) scale(0.7)">
            <circle cx="30" cy="30" r="18" stroke="#00e676" strokeWidth="2" fill="#062414" fillOpacity="0.8" />
            <path d="M30 16 V22 M30 38 V44 M16 30 H22 M38 30 H44" stroke="#00e676" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M22 38 L38 22" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            <circle cx="30" cy="30" r="3" fill="#ffffff" />
            {/* Small mini chart square next to compass */}
            <rect x="52" y="14" width="32" height="24" rx="4" fill="#051c10" stroke="#00e676" strokeWidth="1.5" strokeOpacity="0.6" />
            <path d="M56 30 L64 24 L72 28 L80 18" stroke="#00e676" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Glowing Green Breakout Arrow on Top Right */}
          <path
            d="M142 88 L182 28 M182 28 H158 M182 28 V52"
            stroke="url(#arrow_glow_grad)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#green_glow_filter)"
          />

          {/* Central Trading Candlesticks inside shield (Green, Red, Green, Red, Green) */}
          <g transform="translate(48, 88)">
            {/* Candle 1 (Green) */}
            <line x1="18" y1="20" x2="18" y2="78" stroke="#00e676" strokeWidth="2" />
            <rect x="12" y="32" width="12" height="36" rx="2" fill="#00e676" />

            {/* Candle 2 (Red) */}
            <line x1="42" y1="26" x2="42" y2="72" stroke="#ff3b30" strokeWidth="2" />
            <rect x="36" y="38" width="12" height="26" rx="2" fill="#ff3b30" />

            {/* Candle 3 (Green - Big Center) */}
            <line x1="66" y1="12" x2="66" y2="82" stroke="#00e676" strokeWidth="2" />
            <rect x="60" y="24" width="12" height="48" rx="2" fill="#00e676" />

            {/* Candle 4 (Red) */}
            <line x1="90" y1="18" x2="90" y2="76" stroke="#ff3b30" strokeWidth="2" />
            <rect x="84" y="30" width="12" height="34" rx="2" fill="#ff3b30" />

            {/* Candle 5 (Green - High Breakout) */}
            <line x1="114" y1="6" x2="114" y2="84" stroke="#00e676" strokeWidth="2.5" />
            <rect x="108" y="16" width="12" height="58" rx="2" fill="#10f46e" filter="url(#green_glow_filter)" />

            {/* Candle 6 (Green small) */}
            <line x1="134" y1="28" x2="134" y2="70" stroke="#00e676" strokeWidth="2" />
            <rect x="129" y="38" width="10" height="22" rx="2" fill="#00e676" />
          </g>

          {/* Gradients and Filters */}
          <defs>
            <filter id="green_glow_filter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>

            <linearGradient id="shield_metal_bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2c3e35" />
              <stop offset="50%" stopColor="#14211a" />
              <stop offset="100%" stopColor="#08100b" />
            </linearGradient>

            <linearGradient id="shield_chrome_stroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7bf4ad" />
              <stop offset="30%" stopColor="#ffffff" />
              <stop offset="70%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>

            <linearGradient id="shield_inner_dark" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0a1d13" />
              <stop offset="100%" stopColor="#020804" />
            </linearGradient>

            <linearGradient id="arrow_glow_grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00e676" />
              <stop offset="100%" stopColor="#ffffff" />
            </linearGradient>
          </defs>
        </svg>

        {/* 3D Cyber Banner "LIVE TRADING ACADEMY" */}
        <div className="absolute -bottom-2 w-[190px] sm:w-[205px]">
          <div className="relative py-1.5 px-3 rounded-lg bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 border border-emerald-400/80 shadow-lg shadow-emerald-950 flex items-center justify-center">
            {/* Cyber corner marks */}
            <div className="absolute top-0 left-1 w-1.5 h-1.5 border-t-2 border-l-2 border-emerald-300" />
            <div className="absolute top-0 right-1 w-1.5 h-1.5 border-t-2 border-r-2 border-emerald-300" />
            <div className="absolute bottom-0 left-1 w-1.5 h-1.5 border-b-2 border-l-2 border-emerald-300" />
            <div className="absolute bottom-0 right-1 w-1.5 h-1.5 border-b-2 border-r-2 border-emerald-300" />

            <span className="text-[10px] sm:text-[11px] font-black tracking-widest text-emerald-300 uppercase filter drop-shadow(0 0 4px rgba(16,244,110,0.8))">
              {academyTitle}
            </span>
          </div>

          {/* Under Wings / V-shape metallic accents */}
          <div className="flex justify-center -mt-0.5">
            <svg width="60" height="14" viewBox="0 0 60 14" fill="none">
              <path d="M0 0 L30 12 L60 0 L45 3 L30 8 L15 3 Z" fill="#10f46e" fillOpacity="0.8" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
