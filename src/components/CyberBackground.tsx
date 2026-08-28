import React from 'react';

export const CyberBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      {/* Deep Radial Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-emerald-500/15 rounded-full blur-[100px]" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[300px] h-[250px] bg-green-500/10 rounded-full blur-[90px]" />

      {/* Cyber Circuit Board Grid Background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-35"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="circuit-grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="#10f46e"
              strokeWidth="0.5"
              strokeOpacity="0.08"
            />
            <circle cx="0" cy="0" r="1.5" fill="#10f46e" fillOpacity="0.2" />
            <circle cx="60" cy="60" r="1.5" fill="#10f46e" fillOpacity="0.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit-grid)" />

        {/* Detailed Circuit Traces matching the image bottom and corners */}
        <g stroke="#00e676" strokeWidth="1.2" strokeOpacity="0.25" fill="none" strokeLinecap="round">
          {/* Bottom Left Circuits */}
          <path d="M 10 400 L 40 430 H 110 L 130 450 V 520 L 150 540 H 180" />
          <circle cx="10" cy="400" r="2.5" fill="#00e676" fillOpacity="0.5" />
          <circle cx="180" cy="540" r="2.5" fill="#00e676" fillOpacity="0.5" />

          <path d="M 20 620 H 70 L 90 640 H 150 L 170 660 H 200" />
          <circle cx="20" cy="620" r="2.5" fill="#00e676" fillOpacity="0.5" />
          <circle cx="200" cy="660" r="2.5" fill="#00e676" fillOpacity="0.5" />

          {/* Bottom Right Circuits */}
          <path d="M 390 420 L 360 450 H 300 L 280 470 V 550 L 260 570 H 220" />
          <circle cx="390" cy="420" r="2.5" fill="#00e676" fillOpacity="0.5" />
          <circle cx="220" cy="570" r="2.5" fill="#00e676" fillOpacity="0.5" />

          <path d="M 380 640 H 330 L 310 660 H 250 L 230 680 H 190" />
          <circle cx="380" cy="640" r="2.5" fill="#00e676" fillOpacity="0.5" />
          <circle cx="190" cy="680" r="2.5" fill="#00e676" fillOpacity="0.5" />
        </g>
      </svg>

      {/* LEFT SIDE CANDLESTICKS (Red & Green) */}
      <div className="absolute left-1.5 sm:left-3 top-1/3 -translate-y-1/2 flex flex-col gap-3 opacity-80 candle-anim-1">
        {/* Red Candle 1 */}
        <div className="flex flex-col items-center">
          <div className="w-[1.5px] h-3 bg-red-500" />
          <div className="w-2 sm:w-2.5 h-7 bg-red-500 rounded-[1px] shadow-[0_0_8px_rgba(239,68,68,0.7)]" />
          <div className="w-[1.5px] h-4 bg-red-500" />
        </div>

        {/* Red Candle 2 */}
        <div className="flex flex-col items-center ml-2">
          <div className="w-[1.5px] h-2 bg-red-500" />
          <div className="w-2 sm:w-2.5 h-10 bg-red-500 rounded-[1px] shadow-[0_0_8px_rgba(239,68,68,0.7)]" />
          <div className="w-[1.5px] h-5 bg-red-500" />
        </div>

        {/* Green Candle 1 */}
        <div className="flex flex-col items-center -ml-1">
          <div className="w-[1.5px] h-4 bg-emerald-400" />
          <div className="w-2 sm:w-2.5 h-14 bg-emerald-400 rounded-[1px] shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
          <div className="w-[1.5px] h-3 bg-emerald-400" />
        </div>

        {/* Red Candle 3 */}
        <div className="flex flex-col items-center ml-1">
          <div className="w-[1.5px] h-3 bg-red-500" />
          <div className="w-2 sm:w-2.5 h-6 bg-red-500 rounded-[1px] shadow-[0_0_8px_rgba(239,68,68,0.7)]" />
          <div className="w-[1.5px] h-2 bg-red-500" />
        </div>
      </div>

      {/* RIGHT SIDE CANDLESTICKS (Red & Green) */}
      <div className="absolute right-1.5 sm:right-3 bottom-1/4 flex flex-col gap-2.5 opacity-80 candle-anim-2">
        {/* Red Candle */}
        <div className="flex flex-col items-center -mr-1">
          <div className="w-[1.5px] h-2 bg-red-500" />
          <div className="w-2 sm:w-2.5 h-6 bg-red-500 rounded-[1px] shadow-[0_0_8px_rgba(239,68,68,0.7)]" />
          <div className="w-[1.5px] h-3 bg-red-500" />
        </div>

        {/* Red Candle Big */}
        <div className="flex flex-col items-center mr-1">
          <div className="w-[1.5px] h-4 bg-red-500" />
          <div className="w-2 sm:w-2.5 h-9 bg-red-500 rounded-[1px] shadow-[0_0_8px_rgba(239,68,68,0.7)]" />
          <div className="w-[1.5px] h-3 bg-red-500" />
        </div>

        {/* Green Candle 1 */}
        <div className="flex flex-col items-center -mr-2">
          <div className="w-[1.5px] h-5 bg-emerald-400" />
          <div className="w-2 sm:w-2.5 h-12 bg-emerald-400 rounded-[1px] shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
          <div className="w-[1.5px] h-3 bg-emerald-400" />
        </div>

        {/* Green Candle 2 (Huge Breakout) */}
        <div className="flex flex-col items-center mr-0.5">
          <div className="w-[1.5px] h-6 bg-emerald-400" />
          <div className="w-2 sm:w-2.5 h-16 bg-[#10f46e] rounded-[1px] shadow-[0_0_14px_rgba(16,244,110,1)]" />
          <div className="w-[1.5px] h-4 bg-emerald-400" />
        </div>

        {/* Green Candle 3 */}
        <div className="flex flex-col items-center -mr-1">
          <div className="w-[1.5px] h-3 bg-emerald-400" />
          <div className="w-2 sm:w-2.5 h-8 bg-emerald-400 rounded-[1px] shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
          <div className="w-[1.5px] h-2 bg-emerald-400" />
        </div>
      </div>
    </div>
  );
};
