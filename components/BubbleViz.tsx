'use client';

import { useMemo } from 'react';
import { formatUSD } from '@/lib/utils';
import { WHALE_TIERS } from '@/lib/constants';
import type { Transaction } from '@/lib/types';

interface BubbleVizProps {
  transactions: Transaction[];
}

export default function BubbleViz({ transactions }: BubbleVizProps) {
  const bubbles = useMemo(() => {
    // Take the 40 most recent, generate stable positions
    return transactions.slice(0, 40).map((tx, i) => {
      // Size: log-scale of USD value, clamped
      const minR = 8;
      const maxR = 50;
      const logVal = Math.log10(tx.usdValue);
      const logMin = Math.log10(100_000);
      const logMax = Math.log10(200_000_000);
      const ratio = Math.max(0, Math.min(1, (logVal - logMin) / (logMax - logMin)));
      const r = minR + ratio * (maxR - minR);

      // Position: seeded pseudo-random based on id
      let hash = 0;
      for (let j = 0; j < tx.id.length; j++) hash = ((hash << 5) - hash + tx.id.charCodeAt(j)) | 0;
      const cx = 60 + (Math.abs(hash % 880));
      const cy = 40 + (Math.abs((hash * 7) % 320));

      // Color from coin
      const alpha = 0.6 + ratio * 0.3;

      // Tier
      const tier = tx.usdValue >= 50_000_000 ? WHALE_TIERS.HUMPBACK
        : tx.usdValue >= 10_000_000 ? WHALE_TIERS.MEGA_WHALE
        : tx.usdValue >= 1_000_000 ? WHALE_TIERS.WHALE
        : tx.usdValue >= 500_000 ? WHALE_TIERS.DOLPHIN
        : WHALE_TIERS.SHRIMP;

      return { tx, r, cx, cy, alpha, tier, animDelay: i * 0.08 };
    });
  }, [transactions]);

  return (
    <div className="glass-card overflow-hidden h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#1a1a2e] flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
          🫧 Transaction Bubbles
        </h2>
        <div className="flex items-center gap-3 text-[10px] text-[#8888aa]">
          {Object.values(WHALE_TIERS).map(t => (
            <div key={t.label} className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full" style={{ background: t.color }} />
              <span>{t.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SVG Canvas */}
      <svg
        viewBox="0 0 1000 400"
        className="w-full"
        style={{ background: 'radial-gradient(ellipse at center, #0d0d1a 0%, #06060a 100%)' }}
      >
        <defs>
          {bubbles.map(b => (
            <radialGradient key={b.tx.id + '-g'} id={`grad-${b.tx.id}`}>
              <stop offset="0%" stopColor={b.tx.coinColor} stopOpacity={b.alpha} />
              <stop offset="100%" stopColor={b.tx.coinColor} stopOpacity={0.1} />
            </radialGradient>
          ))}
        </defs>

        {bubbles.map(b => (
          <g key={b.tx.id}>
            {/* Glow */}
            {b.tx.usdValue >= 10_000_000 && (
              <circle
                cx={b.cx} cy={b.cy} r={b.r + 6}
                fill="none"
                stroke={b.tier.color}
                strokeWidth={1.5}
                opacity={0.3}
              >
                <animate
                  attributeName="r"
                  values={`${b.r + 4};${b.r + 12};${b.r + 4}`}
                  dur="3s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.3;0.1;0.3"
                  dur="3s"
                  repeatCount="indefinite"
                />
              </circle>
            )}

            {/* Main bubble */}
            <circle
              cx={b.cx} cy={b.cy} r={b.r}
              fill={`url(#grad-${b.tx.id})`}
              stroke={b.tx.coinColor}
              strokeWidth={1}
              opacity={0.85}
              className="cursor-pointer transition-all duration-300 hover:opacity-100"
            >
              <animate
                attributeName="cy"
                values={`${b.cy};${b.cy - 5};${b.cy}`}
                dur={`${3 + b.animDelay}s`}
                repeatCount="indefinite"
              />
            </circle>

            {/* Label for bigger bubbles */}
            {b.r > 18 && (
              <text
                x={b.cx} y={b.cy}
                textAnchor="middle"
                dominantBaseline="central"
                fill="white"
                fontSize={b.r > 30 ? 11 : 9}
                fontWeight="600"
                fontFamily="monospace"
                className="pointer-events-none"
              >
                {formatUSD(b.tx.usdValue)}
              </text>
            )}

            {/* Coin icon for big bubbles */}
            {b.r > 30 && (
              <text
                x={b.cx} y={b.cy - 14}
                textAnchor="middle"
                dominantBaseline="central"
                fill={b.tx.coinColor}
                fontSize={10}
                fontWeight="700"
                className="pointer-events-none"
              >
                {b.tx.coin}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
