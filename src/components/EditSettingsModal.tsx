import React, { useState } from 'react';
import { X, Check, RefreshCw, Link as LinkIcon, Edit3 } from 'lucide-react';
import { TradingChannelConfig } from '../types';

interface EditSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: TradingChannelConfig;
  onSave: (newConfig: TradingChannelConfig) => void;
}

export const EditSettingsModal: React.FC<EditSettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  onSave,
}) => {
  const [formData, setFormData] = useState<TradingChannelConfig>(config);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  const handleReset = () => {
    setFormData({
      mentorName: 'Shahab',
      mentorPrefix: 'Earn With',
      academyTitle: 'LIVE TRADING ACADEMY',
      challengeText: 'Join the 30-Day Challenge',
      buttonText: 'Join WhatsApp',
      channelUrl: 'https://www.whatsapp.com/channel/0029VbDStBaCBtxFxAGGhh1M',
      feature1: 'Red/Green',
      feature2: 'Big/Small/Numbers',
      feature3: '4k+ members',
      memberCount: '4,890+',
      onlineCount: 1842,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div className="w-full max-w-md rounded-3xl bg-[#08170e] border border-emerald-500/50 p-5 sm:p-6 shadow-[0_0_50px_rgba(16,244,110,0.3)] max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-emerald-900/60">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-[#10f46e]">
              <Edit3 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Customize Page Details</h3>
              <p className="text-xs text-emerald-400/80">Edit Name, WhatsApp Link, or Badges</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-emerald-950 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 mt-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              WhatsApp Channel Link (Button Target):
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#10f46e]">
                <LinkIcon className="w-4 h-4" />
              </div>
              <input
                type="url"
                required
                value={formData.channelUrl}
                onChange={(e) => setFormData({ ...formData, channelUrl: e.target.value })}
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-emerald-800 text-xs text-white focus:outline-none focus:border-[#10f46e] font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Prefix:
              </label>
              <input
                type="text"
                value={formData.mentorPrefix}
                onChange={(e) => setFormData({ ...formData, mentorPrefix: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-emerald-800 text-xs text-white focus:outline-none focus:border-[#10f46e]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Mentor Name:
              </label>
              <input
                type="text"
                value={formData.mentorName}
                onChange={(e) => setFormData({ ...formData, mentorName: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-emerald-800 text-xs text-white focus:outline-none focus:border-[#10f46e]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Challenge Text (Top Badge):
            </label>
            <input
              type="text"
              value={formData.challengeText}
              onChange={(e) => setFormData({ ...formData, challengeText: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-emerald-800 text-xs text-white focus:outline-none focus:border-[#10f46e]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Button Label:
            </label>
            <input
              type="text"
              value={formData.buttonText}
              onChange={(e) => setFormData({ ...formData, buttonText: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-emerald-800 text-xs text-white focus:outline-none focus:border-[#10f46e]"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-300">
              Checklist Pills (Features):
            </label>
            <input
              type="text"
              value={formData.feature1}
              onChange={(e) => setFormData({ ...formData, feature1: e.target.value })}
              placeholder="Pill 1"
              className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-emerald-800 text-xs text-white focus:outline-none focus:border-[#10f46e]"
            />
            <input
              type="text"
              value={formData.feature2}
              onChange={(e) => setFormData({ ...formData, feature2: e.target.value })}
              placeholder="Pill 2"
              className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-emerald-800 text-xs text-white focus:outline-none focus:border-[#10f46e]"
            />
            <input
              type="text"
              value={formData.feature3}
              onChange={(e) => setFormData({ ...formData, feature3: e.target.value })}
              placeholder="Pill 3"
              className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-emerald-800 text-xs text-white focus:outline-none focus:border-[#10f46e]"
            />
          </div>

          <div className="pt-3 border-t border-emerald-900/60 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-1.5 rounded-xl border border-emerald-800 text-slate-400 hover:text-white text-xs flex items-center gap-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-xl text-slate-400 hover:text-white text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#10f46e] text-slate-950 text-xs font-black shadow-lg shadow-emerald-500/20 flex items-center gap-1"
              >
                <Check className="w-4 h-4" />
                <span>Save</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
