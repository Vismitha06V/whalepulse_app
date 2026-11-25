'use client';

import { useState } from 'react';
import { formatUSD, formatCrypto, getWhaleTier, timeAgo, shortenHash } from '@/lib/utils';
import type { Transaction } from '@/lib/types';

interface TxDetailModalProps {
  transaction: Transaction | null;
  onClose: () => void;
}

export default function TxDetailModal({ transaction, onClose }: TxDetailModalProps) {
  const [copied, setCopied] = useState(false);

  if (!transaction) return null;

  const tier = getWhaleTier(transaction.usdValue);

  const copyHash = async () => {
    try {
      await navigator.clipboard.writeText(transaction.hash);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-up"
      onClick={onClose}
    >
      <div
        className="glass-card max-w-lg w-full p-6 border border-[#1a1a2e] shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#8888aa] hover:text-white text-sm px-2 py-1 rounded-lg border border-[#1a1a2e] cursor-pointer"
        >
          ✕
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold"
            style={{ backgroundColor: transaction.coinColor + '25', color: transaction.coinColor }}
          >
            {transaction.coinIcon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg">{tier.emoji}</span>
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: tier.color }}>
                {tier.label}
              </span>
              {transaction.isLive ? (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#00ff88]/15 text-[#00ff88] border border-[#00ff88]/40">
                  ⛓️ LIVE ON-CHAIN
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#4a4a6a]/20 text-[#8888aa] border border-[#4a4a6a]/40">
                  SIMULATED
                </span>
              )}
            </div>
            <h3 className="text-2xl font-black font-mono text-white mt-0.5">
              {formatUSD(transaction.usdValue)}
            </h3>
          </div>
        </div>

        {/* Details grid */}
        <div className="space-y-3 text-sm bg-[#06060a]/80 rounded-xl p-4 border border-[#1a1a2e]">
          <div className="flex justify-between">
            <span className="text-[#8888aa]">Amount</span>
            <span className="font-mono font-semibold text-white">
              {formatCrypto(transaction.amount, transaction.coin)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#8888aa]">Flow Type</span>
            <span className="font-semibold" style={{ color: transaction.txType.color }}>
              {transaction.txType.label}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#8888aa]">From</span>
            <span className="font-mono text-white/90">{transaction.fromLabel}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#8888aa]">To</span>
            <span className="font-mono text-white/90">{transaction.toLabel}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#8888aa]">Time</span>
            <span className="font-mono text-white/80">
              {timeAgo(transaction.timestamp)} ({new Date(transaction.timestamp).toLocaleTimeString()})
            </span>
          </div>
          <div className="flex justify-between items-center gap-2 pt-2 border-t border-[#1a1a2e]">
            <span className="text-[#8888aa]">Tx Hash</span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#00d4ff]">{shortenHash(transaction.hash)}</span>
              <button
                onClick={copyHash}
                className="px-2 py-0.5 rounded text-[11px] border border-[#1a1a2e] text-[#8888aa] hover:text-white cursor-pointer"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        </div>

        {/* Explorer link */}
        {transaction.explorerUrl && (
          <a
            href={transaction.explorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block w-full text-center py-2.5 rounded-xl bg-[#00d4ff]/15 border border-[#00d4ff]/40 text-[#00d4ff] text-xs font-semibold hover:bg-[#00d4ff]/25 transition-colors"
          >
            View Real Transaction on Mempool.space ↗
          </a>
        )}
      </div>
    </div>
  );
}
