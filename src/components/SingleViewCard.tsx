import React, { useState, useEffect } from 'react';
import { ShieldCheck, Check, Sparkles, Copy, Settings, Flame, ExternalLink, Clock, Users, ArrowUpRight } from 'lucide-react';
import { TradingChannelConfig } from '../types';
import { TradingShield } from './TradingShield';
import { CyberBackground } from './CyberBackground';
import { triggerJoinConfetti } from '../utils/confetti';

interface SingleViewCardProps {
  config: TradingChannelConfig;
  onOpenSettings: () => void;
}

export const SingleViewCard: React.FC<SingleViewCardProps> = ({
  config,
  onOpenSettings,
}) => {
  const [copied, setCopied] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(config.onlineCount || 1842);
  const [countdown, setCountdown] = useState(285); // 04:45

  // Timer countdown simulation for urgency
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 1 ? prev - 1 : 300));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Online active users subtle fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineUsers((prev) => prev + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 3 + 1));
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const formatCountdown = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleJoinWhatsApp = () => {
    triggerJoinConfetti();
    try {
      if (typeof window !== 'undefined' && (window as any).fbq) {
        // Track Lead with required valid ISO 3-letter currency code & numeric value to fix ROAS warning
        (window as any).fbq('track', 'Lead', {
          content_name: 'WhatsApp Channel Join',
          content_category: 'Live Trading Academy',
          currency: 'USD',
          value: 1.00,
        });
      }
    } catch {
      // safe fallback
    }
    window.open(config.channelUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(config.channelUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative w-full h-[100dvh] max-h-[100dvh] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden bg-[#030704]">
      {/* Background Ambience & Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-950/40 via-[#030805] to-[#010402]" />

      {/* Main Single-Screen Phone Frame (No Scroll) */}
      <div
        id="single-screen-app"
        className="relative w-full max-w-[420px] h-[98dvh] max-h-[860px] rounded-[36px] sm:rounded-[42px] bg-[#07110a]/95 border-2 border-emerald-500/40 shadow-[0_0_50px_rgba(16,244,110,0.2)] flex flex-col justify-between items-center px-4 sm:px-6 py-4 sm:py-5 overflow-hidden z-10 neon-border-pulse"
      >
        {/* Animated Cyber Circuits & Candlesticks on Left and Right */}
        <CyberBackground />

        {/* Top Mini Header / Live Status Bar */}
        <div className="w-full flex items-center justify-between z-20 text-[11px] text-emerald-400/90 font-semibold select-none px-1">
          <div className="flex items-center gap-1.5 bg-emerald-950/70 border border-emerald-500/30 px-2.5 py-1 rounded-full shadow-inner">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10f46e]"></span>
            </span>
            <span className="font-mono text-emerald-300">{onlineUsers.toLocaleString()} Online</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleCopyLink}
              title="Copy WhatsApp Link"
              className="p-1.5 rounded-full bg-slate-900/80 border border-emerald-500/30 text-slate-300 hover:text-emerald-400 hover:border-emerald-400 transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={onOpenSettings}
              title="Customize Name & Settings"
              className="p-1.5 rounded-full bg-slate-900/80 border border-emerald-500/30 text-slate-400 hover:text-white hover:border-emerald-400 transition"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 1. Shield Emblem at Top (Accurate match from photo) */}
        <div className="z-20 my-auto py-1">
          <TradingShield academyTitle={config.academyTitle} />
        </div>

        {/* 2. Main Title: "Earn With Shahab" */}
        <div className="z-20 text-center my-auto">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white flex items-center justify-center gap-2 drop-shadow-md">
            <span>{config.mentorPrefix}</span>
            <span className="text-[#10f46e] filter drop-shadow-[0_0_12px_rgba(16,244,110,0.8)]">
              {config.mentorName}
            </span>
          </h1>
        </div>

        {/* 3. Challenge Badge Pill: "🔥 Join the 30-Day Challenge" */}
        <div className="z-20 w-full max-w-[340px] my-auto">
          <div className="w-full py-2.5 px-4 rounded-full bg-[#08170e]/90 border border-emerald-500/50 shadow-[0_0_15px_rgba(16,244,110,0.2)] flex items-center justify-center gap-2 text-center text-xs sm:text-sm font-bold text-white tracking-wide">
            <span className="text-base">🔥</span>
            <span>{config.challengeText}</span>
          </div>
        </div>

        {/* 4. MEGA NEON CTA BUTTON: WhatsApp Icon + Hand Emoji/Icon + "Join WhatsApp Channel" + Live Pulse */}
        <div className="z-20 w-full max-w-[340px] my-auto">
          <button
            id="join-whatsapp-button"
            onClick={handleJoinWhatsApp}
            className="w-full py-3.5 sm:py-4 px-3 sm:px-4 rounded-full neon-glow-btn text-slate-950 font-black tracking-wide flex items-center justify-between cursor-pointer group select-none transition-all shadow-[0_0_25px_rgba(16,244,110,0.7)]"
          >
            {/* Left side: WhatsApp Icon + Pointing Hand Icon */}
            <div className="flex items-center gap-1.5 shrink-0">
              {/* WhatsApp SVG Circle */}
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/25 border border-white/40 flex items-center justify-center text-slate-950 shadow-inner group-hover:scale-105 transition-transform">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 fill-current text-slate-950" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
              </div>

              {/* Hand Icon pointing right towards the text 👉 */}
              <span className="text-xl sm:text-2xl inline-block -mr-1 animate-pulse select-none filter drop-shadow-sm group-hover:translate-x-1 transition-transform">
                👉
              </span>
            </div>

            {/* Exact Button Title: "Join WhatsApp Channel" */}
            <span className="font-black text-base sm:text-lg text-slate-950 tracking-tight drop-shadow-sm flex-1 text-center whitespace-nowrap px-1">
              Join WhatsApp Channel
            </span>

            {/* Live Pulsing Dot on the right */}
            <div className="relative flex items-center justify-center w-4 h-4 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-950 opacity-60"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-slate-950"></span>
            </div>
          </button>
        </div>

        {/* 5. Three Checklist Pill Badges matching user's image */}
        <div className="z-20 w-full max-w-[340px] flex flex-col gap-2.5 my-auto">
          {/* Pill 1: Red/Green */}
          <div className="w-full py-2.5 px-4 rounded-full bg-[#06140b]/90 border border-emerald-500/40 flex items-center gap-3 shadow-[0_0_10px_rgba(16,244,110,0.1)]">
            <div className="w-6 h-6 rounded-full bg-[#10f46e] text-slate-950 flex items-center justify-center font-bold text-xs shrink-0 shadow-md">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <span className="text-sm sm:text-base font-bold text-white tracking-wide">
              {config.feature1}
            </span>
          </div>

          {/* Pill 2: Big/Small/Numbers */}
          <div className="w-full py-2.5 px-4 rounded-full bg-[#06140b]/90 border border-emerald-500/40 flex items-center gap-3 shadow-[0_0_10px_rgba(16,244,110,0.1)]">
            <div className="w-6 h-6 rounded-full bg-[#10f46e] text-slate-950 flex items-center justify-center font-bold text-xs shrink-0 shadow-md">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <span className="text-sm sm:text-base font-bold text-white tracking-wide">
              {config.feature2}
            </span>
          </div>

          {/* Pill 3: 4k+ members */}
          <div className="w-full py-2.5 px-4 rounded-full bg-[#06140b]/90 border border-emerald-500/40 flex items-center gap-3 shadow-[0_0_10px_rgba(16,244,110,0.1)]">
            <div className="w-6 h-6 rounded-full bg-[#10f46e] text-slate-950 flex items-center justify-center font-bold text-xs shrink-0 shadow-md">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
            <span className="text-sm sm:text-base font-bold text-white tracking-wide flex items-center justify-between w-full">
              <span>{config.feature3}</span>
              <span className="text-[10px] text-emerald-400 font-normal bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/20">
                Verified
              </span>
            </span>
          </div>
        </div>

        {/* Bottom Trust & Signal Urgency Indicator */}
        <div className="z-20 w-full text-center text-[10px] sm:text-[11px] text-emerald-400/80 font-medium select-none pt-1">
          <div className="flex items-center justify-center gap-1.5">
            <Clock className="w-3 h-3 text-[#10f46e] animate-pulse" />
            <span>Next Live Trading Alert in:</span>
            <span className="font-mono font-bold text-[#10f46e] bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-500/30">
              {formatCountdown(countdown)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
