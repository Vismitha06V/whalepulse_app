'use client';

import { useEffect, useState } from 'react';
import { formatUSD, formatCrypto, getWhaleTier } from '@/lib/utils';
import type { Transaction } from '@/lib/types';

interface MegaWhaleAlertProps {
  transaction: Transaction | null;
  onDismiss: () => void;
}

export default function MegaWhaleAlert({ transaction, onDismiss }: MegaWhaleAlertProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (transaction) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(onDismiss, 400);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [transaction, onDismiss]);

  if (!transaction) return null;

  const tier = getWhaleTier(transaction.usdValue);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-400 ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      onClick={() => { setVisible(false); setTimeout(onDismiss, 400); }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Alert card */}
      <div className="mega-alert relative glass-card p-6 md:p-8 max-w-md w-full text-center border-2"
        style={{ borderColor: tier.color + '60' }}
      >
        <div className="text-5xl mb-3">{tier.emoji}</div>
        <h3 className="text-lg font-bold text-white mb-1 uppercase tracking-wider">
          {tier.label} Detected!
        </h3>

        <p className="text-3xl md:text-4xl font-black font-mono my-3" style={{ color: tier.color }}>
          {formatUSD(transaction.usdValue)}
        </p>

        <p className="text-sm text-[#8888aa] mb-1">
          {formatCrypto(transaction.amount, transaction.coin)}
        </p>

        <div className="flex items-center justify-center gap-2 text-sm mt-3">
          <span className="text-white/70">{transaction.fromLabel}</span>
          <span className="text-[#4a4a6a]">→</span>
          <span className="text-white/70">{transaction.toLabel}</span>
        </div>

        <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border"
          style={{ color: transaction.txType.color, borderColor: transaction.txType.color + '40', backgroundColor: transaction.txType.color + '15' }}
        >
          {transaction.txType.label}
        </div>

        <p className="mt-4 text-[10px] text-[#4a4a6a]">Click anywhere to dismiss</p>
      </div>
    </div>
  );
}
