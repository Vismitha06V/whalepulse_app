'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Header from '@/components/Header';
import StatsGrid from '@/components/StatsGrid';
import BubbleViz from '@/components/BubbleViz';
import VolumeChart from '@/components/VolumeChart';
import WhaleFeed from '@/components/WhaleFeed';
import MegaWhaleAlert from '@/components/MegaWhaleAlert';
import { DEFAULT_PRICES } from '@/lib/constants';
import {
  generateInitialTransactions,
  generateNewTransaction,
  calculateStats,
  generateVolumeData,
} from '@/lib/dataEngine';
import type { Transaction, Stats, VolumeDataPoint } from '@/lib/types';

const MAX_TXS = 80;

export default function Home() {
  const [prices] = useState<Record<string, number>>(DEFAULT_PRICES);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalVolume: 0, transactionCount: 0, biggestTransaction: 0,
    avgSize: 0, exchangeInflow: 0, exchangeOutflow: 0,
    whaleCount: 0, megaWhaleCount: 0, netFlow: 0,
  });
  const [volumeData, setVolumeData] = useState<VolumeDataPoint[]>([]);
  const [megaAlert, setMegaAlert] = useState<Transaction | null>(null);
  const initialized = useRef(false);

  // Initialize data on mount
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const initial = generateInitialTransactions(prices, 30);
    setTransactions(initial);
    setStats(calculateStats(initial));
    setVolumeData(generateVolumeData());
  }, [prices]);

  // Simulate real-time incoming transactions
  useEffect(() => {
    const interval = setInterval(() => {
      const newTx = generateNewTransaction(prices);

      setTransactions(prev => {
        const updated = [newTx, ...prev].slice(0, MAX_TXS);
        setStats(calculateStats(updated));
        return updated;
      });

      // Trigger mega whale alert for huge transactions
      if (newTx.usdValue >= 50_000_000) {
        setMegaAlert(newTx);
      }
    }, 3000 + Math.random() * 4000); // 3-7 seconds between new txs

    return () => clearInterval(interval);
  }, [prices]);

  // Refresh volume data periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setVolumeData(generateVolumeData());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  const dismissAlert = useCallback(() => setMegaAlert(null), []);

  return (
    <div className="min-h-screen bg-[#06060a]">
      <Header prices={prices} txCount={transactions.length} />

      <main className="max-w-[1440px] mx-auto px-4 md:px-8 py-6 space-y-6">
        {/* Stats row */}
        <StatsGrid stats={stats} />

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Bubble visualization — wider */}
          <div className="lg:col-span-3">
            <BubbleViz transactions={transactions} />
          </div>

          {/* Volume chart */}
          <div className="lg:col-span-2">
            <VolumeChart data={volumeData} />
          </div>
        </div>

        {/* Whale feed */}
        <WhaleFeed transactions={transactions} />

        {/* Footer */}
        <footer className="text-center py-6 text-xs text-[#4a4a6a]">
          <p>
            🐋 <span className="text-[#00d4ff]">WhalePulse</span> — Real-time crypto whale tracker
          </p>
          <p className="mt-1">
            Data simulated for demo • Connect Whale Alert API for live data
          </p>
        </footer>
      </main>

      {/* Mega whale overlay alert */}
      <MegaWhaleAlert transaction={megaAlert} onDismiss={dismissAlert} />
    </div>
  );
}
