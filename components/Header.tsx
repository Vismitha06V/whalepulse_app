'use client';

import { DEFAULT_PRICES } from '@/lib/constants';

interface HeaderProps {
  prices: Record<string, number>;
  txCount: number;
}

const coins = [
  { key: 'BTC', label: 'BTC', color: '#f7931a' },
  { key: 'ETH', label: 'ETH', color: '#627eea' },
  { key: 'SOL', label: 'SOL', color: '#9945ff' },
  { key: 'XRP', label: 'XRP', color: '#00aae4' },
];

export default function Header({ prices, txCount }: HeaderProps) {
  return (
    <header className="w-full border-b border-[#1a1a2e] bg-[#06060a]/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-3 flex items-center justify-between gap-4 flex-wrap">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <span className="text-2xl">🐋</span>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight">
            <span className="text-[#00d4ff]">Whale</span>
            <span className="text-white">Pulse</span>
          </h1>
          <div className="flex items-center gap-2 ml-3 px-2 py-1 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20">
            <div className="live-dot" />
            <span className="text-xs font-medium text-[#00ff88]">LIVE</span>
          </div>
        </div>

        {/* Price ticker */}
        <div className="flex items-center gap-4 md:gap-6">
          {coins.map(c => {
            const price = prices[c.key] ?? DEFAULT_PRICES[c.key];
            return (
              <div key={c.key} className="flex items-center gap-2">
                <span className="text-xs font-semibold" style={{ color: c.color }}>
                  {c.label}
                </span>
                <span className="text-sm font-mono text-white/90">
                  ${price.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
              </div>
            );
          })}
        </div>

        {/* Tx counter */}
        <div className="hidden md:flex items-center gap-2 text-xs text-[#8888aa]">
          <span className="font-mono text-white/70">{txCount}</span>
          <span>transactions tracked</span>
        </div>
      </div>
    </header>
  );
}
