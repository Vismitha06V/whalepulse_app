'use client';

import { formatUSD } from '@/lib/utils';
import type { Stats } from '@/lib/types';

interface StatsGridProps {
  stats: Stats;
}

export default function StatsGrid({ stats }: StatsGridProps) {
  const cards = [
    {
      label: '24h Whale Volume',
      value: formatUSD(stats.totalVolume),
      icon: '💰',
      color: '#00d4ff',
      glow: 'glow-cyan',
    },
    {
      label: 'Whale Transactions',
      value: stats.whaleCount.toString(),
      sub: `${stats.megaWhaleCount} mega whales`,
      icon: '🐋',
      color: '#8b5cf6',
      glow: 'glow-purple',
    },
    {
      label: 'Biggest Transaction',
      value: formatUSD(stats.biggestTransaction),
      icon: '🚨',
      color: '#ff8800',
      glow: '',
    },
    {
      label: 'Net Exchange Flow',
      value: formatUSD(Math.abs(stats.netFlow)),
      sub: stats.netFlow >= 0 ? '↑ Outflow (Bullish)' : '↓ Inflow (Bearish)',
      icon: stats.netFlow >= 0 ? '📈' : '📉',
      color: stats.netFlow >= 0 ? '#00ff88' : '#ff3366',
      glow: stats.netFlow >= 0 ? 'glow-green' : 'glow-red',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`glass-card p-4 md:p-5 animate-fade-up ${card.glow}`}
        >
          <div className="flex items-start justify-between mb-2">
            <span className="text-xs font-medium text-[#8888aa] uppercase tracking-wider">
              {card.label}
            </span>
            <span className="text-lg">{card.icon}</span>
          </div>
          <p className="text-xl md:text-2xl font-bold font-mono" style={{ color: card.color }}>
            {card.value}
          </p>
          {card.sub && (
            <p className="text-xs mt-1" style={{ color: card.color, opacity: 0.7 }}>
              {card.sub}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
