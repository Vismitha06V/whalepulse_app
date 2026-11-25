'use client';

import { COINS } from '@/lib/constants';

export interface FilterState {
  coin: string;
  minUsd: number;
  txType: string;
  onlyLive: boolean;
}

interface FilterBarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  isPaused: boolean;
  onTogglePause: () => void;
  totalFiltered: number;
  totalAll: number;
}

const SIZE_OPTIONS = [
  { label: 'All Sizes', value: 0 },
  { label: '$500K+', value: 500_000 },
  { label: '$1M+', value: 1_000_000 },
  { label: '$10M+', value: 10_000_000 },
];

const TYPE_OPTIONS = [
  { label: 'All Flows', value: 'ALL' },
  { label: 'Inflow (Sell)', value: 'Exchange Inflow' },
  { label: 'Outflow (Buy)', value: 'Exchange Outflow' },
  { label: 'Transfer', value: 'Whale Transfer' },
];

export default function FilterBar({
  filters,
  onChange,
  isPaused,
  onTogglePause,
  totalFiltered,
  totalAll,
}: FilterBarProps) {
  const coinList = ['ALL', ...Object.keys(COINS)];

  return (
    <div className="glass-card p-3 md:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      {/* Coin filter pills */}
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-[11px] uppercase tracking-wider text-[#8888aa] mr-1">Asset:</span>
        {coinList.map((coin) => {
          const active = filters.coin === coin;
          const color = coin === 'ALL' ? '#00d4ff' : COINS[coin].color;
          return (
            <button
              key={coin}
              onClick={() => onChange({ ...filters, coin })}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                active
                  ? 'text-white'
                  : 'text-[#8888aa] border-[#1a1a2e] bg-[#06060a]/60 hover:text-white'
              }`}
              style={
                active
                  ? {
                      backgroundColor: color + '25',
                      borderColor: color + '80',
                      color,
                    }
                  : undefined
              }
            >
              {coin === 'ALL' ? 'All Coins' : `${COINS[coin].icon} ${coin}`}
            </button>
          );
        })}
      </div>

      {/* Size + Flow + Live + Pause */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Size selector */}
        <select
          value={filters.minUsd}
          onChange={(e) => onChange({ ...filters, minUsd: Number(e.target.value) })}
          aria-label="Minimum transaction size"
          className="bg-[#06060a] border border-[#1a1a2e] text-xs text-white/90 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#00d4ff]"
        >
          {SIZE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Flow selector */}
        <select
          value={filters.txType}
          onChange={(e) => onChange({ ...filters, txType: e.target.value })}
          aria-label="Transaction flow type"
          className="bg-[#06060a] border border-[#1a1a2e] text-xs text-white/90 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#00d4ff]"
        >
          {TYPE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* On-chain only toggle */}
        <button
          onClick={() => onChange({ ...filters, onlyLive: !filters.onlyLive })}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
            filters.onlyLive
              ? 'bg-[#00ff88]/15 border-[#00ff88]/50 text-[#00ff88]'
              : 'bg-[#06060a] border-[#1a1a2e] text-[#8888aa] hover:text-white'
          }`}
          title="Show only real on-chain transactions fetched from Mempool.space"
        >
          ⛓️ On-Chain Only
        </button>

        {/* Pause / Resume */}
        <button
          onClick={onTogglePause}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
            isPaused
              ? 'bg-[#ff8800]/15 border-[#ff8800]/50 text-[#ff8800]'
              : 'bg-[#00d4ff]/15 border-[#00d4ff]/40 text-[#00d4ff]'
          }`}
        >
          {isPaused ? '▶ Resume' : '⏸ Pause'}
        </button>

        <span className="text-[11px] font-mono text-[#4a4a6a] ml-1">
          {totalFiltered}/{totalAll}
        </span>
      </div>
    </div>
  );
}
