'use client';

import { useMemo } from 'react';
import { formatUSD } from '@/lib/utils';
import { WHALE_TIERS } from '@/lib/constants';
import type { Transaction } from '@/lib/types';

interface BubbleVizProps {
  transactions: Transaction[];
  onSelectTx?: (tx: Transaction) => void;
}

export default function BubbleViz({ transactions, onSelectTx }: BubbleVizProps) {
  const bubbles = useMemo(() => {
    return transactions.slice(0, 40).map((tx, i) => {
      const minR = 8;
      const maxR = 50;
      const logVal = Math.log10(Math.max(50_000, tx.usdValue));
      const logMin = Math.log10(50_000);
      const logMax = Math.log10(200_000_000);
      const ratio = Math.max(0, Math.min(1, (logVal - logMin) / (logMax - logMin)));
      const r = minR + ratio * (maxR - minR);

      let hash = 0;
      for (let j = 0; j < tx.id.length; j++) hash = ((hash << 5) - hash + tx.id.charCodeAt(j)) | 0;
      const cx = 60 + Math.abs(hash % 880);
      const cy = 45 + Math.abs((hash * 7) % 310);

      const alpha = 0.6 + ratio * 0.3;

      const tier =
        tx.usdValue >= 50_000_000
          ? WHALE_TIERS.HUMPBACK
          : tx.usdValue >= 10_000_000
          ? WHALE_TIERS.MEGA_WHALE
          : tx.usdValue >= 1_000_000
          ? WHALE_TIERS.WHALE
          : tx.usdValue >= 500_000
          ? WHALE_TIERS.DOLPHIN
          : WHALE_TIERS.SHRIMP;

      return { tx, r, cx, cy, alpha, tier, animDelay: i * 0.08 };
    });
  }, [transactions]);

  return (
    <div className="glass-card overflow-hidden h-full">
      <div className="px-4 py-3 border-b border-[#1a1a2e] flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
            🫧 Transaction Bubbles
          </h2>
          <span className="text-[10px] text-[#4a4a6a]">(click any bubble)</span>
        </div>
        <div className="flex items-center gap-3 text-[10px] text-[#8888aa] flex-wrap">
          {Object.values(WHALE_TIERS).map((t) => (
            <div key={t.label} className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full" style={{ background: t.color }} />
              <span>{t.label}</span>
            </div>
          ))}
        </div>
      </div>

      <svg
        viewBox="0 0 1000 400"
        className="w-full"
        style={{ background: 'radial-gradient(ellipse at center, #0d0d1a 0%, #06060a 100%)' }}
      >
        <defs>
          {bubbles.map((b) => (
            <radialGradient key={b.tx.id + '-g'} id={`grad-${b.tx.id}`}>
              <stop offset="0%" stopColor={b.tx.coinColor} stopOpacity={b.alpha} />
              <stop offset="100%" stopColor={b.tx.coinColor} stopOpacity={0.12} />
            </radialGradient>
          ))}
        </defs>

        {bubbles.length === 0 && (
          <text
            x="500"
            y="200"
            textAnchor="middle"
            fill="#4a4a6a"
            fontSize="14"
            fontFamily="sans-serif"
          >
            No transactions match current filters
          </text>
        )}

        {bubbles.map((b) => (
          <g
            key={b.tx.id}
            onClick={() => onSelectTx?.(b.tx)}
            className="cursor-pointer group"
          >
            <title>{`${b.tx.coin} ${formatUSD(b.tx.usdValue)} (${b.tx.txType.label}) — Click for details`}</title>

            {(b.tx.usdValue >= 10_000_000 || b.tx.isLive) && (
              <circle
                cx={b.cx}
                cy={b.cy}
                r={b.r + 6}
                fill="none"
                stroke={b.tx.isLive ? '#00ff88' : b.tier.color}
                strokeWidth={1.5}
                opacity={0.35}
              >
                <animate
                  attributeName="r"
                  values={`${b.r + 4};${b.r + 12};${b.r + 4}`}
                  dur="3s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.35;0.1;0.35"
                  dur="3s"
                  repeatCount="indefinite"
                />
              </circle>
            )}

            <circle
              cx={b.cx}
              cy={b.cy}
              r={b.r}
              fill={`url(#grad-${b.tx.id})`}
              stroke={b.tx.isLive ? '#00ff88' : b.tx.coinColor}
              strokeWidth={b.tx.isLive ? 1.5 : 1}
              opacity={0.85}
              className="transition-opacity duration-200 hover:opacity-100"
            >
              <animate
                attributeName="cy"
                values={`${b.cy};${b.cy - 5};${b.cy}`}
                dur={`${3 + b.animDelay}s`}
                repeatCount="indefinite"
              />
            </circle>

            {b.r > 18 && (
              <text
                x={b.cx}
                y={b.cy}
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

            {b.r > 30 && (
              <text
                x={b.cx}
                y={b.cy - 14}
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
