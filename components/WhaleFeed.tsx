'use client';

import { formatUSD, formatCrypto, timeAgo, getWhaleTier, shortenHash } from '@/lib/utils';
import type { Transaction } from '@/lib/types';

interface WhaleFeedProps {
  transactions: Transaction[];
}

function TxTypeBadge({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border"
      style={{
        color,
        backgroundColor: color + '18',
        borderColor: color + '40',
      }}
    >
      {label}
    </span>
  );
}

function TransactionRow({ tx, index }: { tx: Transaction; index: number }) {
  const tier = getWhaleTier(tx.usdValue);

  return (
    <div
      className="animate-slide-in flex items-center gap-3 md:gap-4 px-4 py-3 border-b border-[#1a1a2e]/60 hover:bg-white/[0.02] transition-colors"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      {/* Tier emoji */}
      <div className="text-xl md:text-2xl flex-shrink-0 w-9 text-center">{tier.emoji}</div>

      {/* Coin badge */}
      <div
        className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
        style={{ backgroundColor: tx.coinColor + '20', color: tx.coinColor }}
      >
        {tx.coinIcon}
      </div>

      {/* Main info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-semibold text-white">
            {formatCrypto(tx.amount, tx.coin)}
          </span>
          <span className="text-lg font-bold font-mono" style={{ color: tier.color }}>
            {formatUSD(tx.usdValue)}
          </span>
        </div>
        <div className="flex items-center gap-1.5 mt-0.5 text-xs text-[#8888aa]">
          <span className="font-medium" style={{ color: tx.txType.color === '#ff3366' ? '#ff6688' : '#aaa' }}>
            {tx.fromLabel}
          </span>
          <span className="text-[#4a4a6a]">→</span>
          <span className="font-medium" style={{ color: tx.txType.color === '#00ff88' ? '#00ff88' : '#aaa' }}>
            {tx.toLabel}
          </span>
        </div>
      </div>

      {/* Type + time */}
      <div className="flex-shrink-0 text-right flex flex-col items-end gap-1">
        <TxTypeBadge label={tx.txType.label} color={tx.txType.color} />
        <span className="text-[11px] text-[#4a4a6a] font-mono">{timeAgo(tx.timestamp)}</span>
      </div>
    </div>
  );
}

export default function WhaleFeed({ transactions }: WhaleFeedProps) {
  return (
    <div className="glass-card overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#1a1a2e] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="live-dot" />
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
            Live Whale Feed
          </h2>
        </div>
        <span className="text-xs text-[#4a4a6a] font-mono">
          {transactions.length} transactions
        </span>
      </div>

      {/* Scrollable feed */}
      <div className="max-h-[520px] overflow-y-auto">
        {transactions.map((tx, i) => (
          <TransactionRow key={tx.id} tx={tx} index={i} />
        ))}
      </div>
    </div>
  );
}
