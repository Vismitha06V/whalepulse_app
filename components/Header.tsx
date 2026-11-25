'use client';

import { DEFAULT_PRICES } from '@/lib/constants';

interface HeaderProps {
  prices: Record<string, number>;
  changes?: Record<string, number>;
  priceSource?: string;
  txCount: number;
}

const coins = [
  { key: 'BTC', label: 'BTC', color: '#f7931a' },
  { key: 'ETH', label: 'ETH', color: '#627eea' },
  { key: 'SOL', label: 'SOL', color: '#9945ff' },
  { key: 'XRP', label: 'XRP', color: '#00aae4' },
];

export default function Header({ prices, changes = {}, priceSource, txCount }: HeaderProps) {
  const isLivePrices = priceSource?.startsWith('coingecko');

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
          <div className="flex items-center gap-2 ml-2 px-2.5 py-1 rounded-full bg-[#00ff88]/10 border border-[#00ff88]/20">
            <div className="live-dot" />
            <span className="text-xs font-medium text-[#00ff88]">
              {isLivePrices ? 'LIVE' : 'DEMO'}
            </span>
          </div>
        </div>

        {/* Price ticker */}
        <div className="flex items-center gap-4 md:gap-6 flex-wrap">
          {coins.map((c) => {
            const price = prices[c.key] ?? DEFAULT_PRICES[c.key];
            const change = changes[c.key];
            const hasChange = typeof change === 'number' && change !== 0;

            return (
              <div key={c.key} className="flex items-center gap-1.5">
                <span className="text-xs font-semibold" style={{ color: c.color }}>
                  {c.label}
                </span>
                <span className="text-sm font-mono text-white/90">
                  ${price.toLocaleString(undefined, { maximumFractionDigits: price < 10 ? 2 : 0 })}
                </span>
                {hasChange && (
                  <span
                    className="text-[10px] font-mono font-semibold"
                    style={{ color: change >= 0 ? '#00ff88' : '#ff3366' }}
                  >
                    {change >= 0 ? '+' : ''}
                    {change.toFixed(1)}%
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Tx counter */}
        <div className="hidden md:flex items-center gap-2 text-xs text-[#8888aa]">
          <span className="font-mono text-white/70">{txCount}</span>
          <span>tracked</span>
        </div>
      </div>
    </header>
  );
}
