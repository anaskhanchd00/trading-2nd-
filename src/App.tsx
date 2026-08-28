import React, { useState, useEffect } from 'react';
import { TradingChannelConfig } from './types';
import { SingleViewCard } from './components/SingleViewCard';
import { EditSettingsModal } from './components/EditSettingsModal';

const DEFAULT_TRADING_CONFIG: TradingChannelConfig = {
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
};

export default function App() {
  const [config, setConfig] = useState<TradingChannelConfig>(() => {
    const saved = localStorage.getItem('trading_wa_config');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return DEFAULT_TRADING_CONFIG;
      }
    }
    return DEFAULT_TRADING_CONFIG;
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleSaveConfig = (newConfig: TradingChannelConfig) => {
    setConfig(newConfig);
    localStorage.setItem('trading_wa_config', JSON.stringify(newConfig));
  };

  return (
    <div className="h-[100dvh] w-full overflow-hidden bg-[#020603] text-white flex items-center justify-center select-none font-sans">
      <SingleViewCard
        config={config}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <EditSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={config}
        onSave={handleSaveConfig}
      />
    </div>
  );
}
