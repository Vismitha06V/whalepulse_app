'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import Header from '@/components/Header';
import StatsGrid from '@/components/StatsGrid';
import FilterBar, { type FilterState } from '@/components/FilterBar';
import BubbleViz from '@/components/BubbleViz';
import VolumeChart from '@/components/VolumeChart';
import WhaleFeed from '@/components/WhaleFeed';
import MegaWhaleAlert from '@/components/MegaWhaleAlert';
import TxDetailModal from '@/components/TxDetailModal';
import { DEFAULT_PRICES } from '@/lib/constants';
import {
  generateInitialTransactions,
  generateNewTransaction,
  calculateStats,
  generateVolumeData,
} from '@/lib/dataEngine';
import type { Transaction, VolumeDataPoint } from '@/lib/types';

const MAX_TXS = 100;

export default function Home() {
  const [prices, setPrices] = useState<Record<string, number>>(DEFAULT_PRICES);
  const [changes, setChanges] = useState<Record<string, number>>({});
  const [priceSource, setPriceSource] = useState<string>('default');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [volumeData, setVolumeData] = useState<VolumeDataPoint[]>([]);
  const [megaAlert, setMegaAlert] = useState<Transaction | null>(null);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    coin: 'ALL',
    minUsd: 0,
    txType: 'ALL',
    onlyLive: false,
  });

  const initialized = useRef(false);
  const seenLiveIds = useRef<Set<string>>(new Set());

  // Fetch live prices from CoinGecko via /api/prices
  const fetchPrices = useCallback(async () => {
    try {
      const res = await fetch('/api/prices');
      if (!res.ok) return;
      const data = await res.json();
      if (data.prices) setPrices(data.prices);
      if (data.changes) setChanges(data.changes);
      if (data.source) setPriceSource(data.source);
    } catch {
      // Keep existing prices on transient failure
    }
  }, []);

  // Fetch real on-chain BTC transactions from Mempool.space via /api/whales
  const fetchLiveWhales = useCallback(async (btcPrice: number) => {
    try {
      const res = await fetch(`/api/whales?btcPrice=${Math.round(btcPrice)}`);
      if (!res.ok) return;
      const data = await res.json();
      const incoming: Transaction[] = (data.transactions ?? []).filter(
        (tx: Transaction) => !seenLiveIds.current.has(tx.id)
      );

      if (incoming.length > 0) {
        incoming.forEach((tx) => seenLiveIds.current.add(tx.id));
        setTransactions((prev) => [...incoming, ...prev].slice(0, MAX_TXS));

        const huge = incoming.find((tx) => tx.usdValue >= 50_000_000);
        if (huge) setMegaAlert(huge);
      }
    } catch {
      // Ignore transient network errors
    }
  }, []);

  // Initialize on mount
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const initial = generateInitialTransactions(DEFAULT_PRICES, 30);
    setTransactions(initial);
    setVolumeData(generateVolumeData());

    fetchPrices();
    fetchLiveWhales(DEFAULT_PRICES.BTC);
  }, [fetchPrices, fetchLiveWhales]);

  // Refresh live prices every 30s
  useEffect(() => {
    const id = setInterval(fetchPrices, 30_000);
    return () => clearInterval(id);
  }, [fetchPrices]);

  // Poll real on-chain whales every 12s (unless paused)
  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      fetchLiveWhales(prices.BTC ?? DEFAULT_PRICES.BTC);
    }, 12_000);
    return () => clearInterval(id);
  }, [isPaused, prices.BTC, fetchLiveWhales]);

  // Supplement with simulated multi-chain whale stream every 4-6s (unless paused)
  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      const newTx = generateNewTransaction(prices);
      setTransactions((prev) => [newTx, ...prev].slice(0, MAX_TXS));

      if (newTx.usdValue >= 50_000_000) {
        setMegaAlert(newTx);
      }
    }, 4500);

    return () => clearInterval(id);
  }, [isPaused, prices]);

  // Refresh volume chart periodically
  useEffect(() => {
    const id = setInterval(() => {
      setVolumeData(generateVolumeData());
    }, 60_000);
    return () => clearInterval(id);
  }, []);

  // Filtered transactions
  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      if (filters.coin !== 'ALL' && tx.coin !== filters.coin) return false;
      if (filters.minUsd > 0 && tx.usdValue < filters.minUsd) return false;
      if (filters.txType !== 'ALL' && tx.txType.label !== filters.txType) return false;
      if (filters.onlyLive && !tx.isLive) return false;
      return true;
    });
  }, [transactions, filters]);

  const stats = useMemo(() => calculateStats(filteredTransactions), [filteredTransactions]);

  const dismissAlert = useCallback(() => setMegaAlert(null), []);

  return (
    <div className="min-h-screen bg-[#06060a]">
      <Header
        prices={prices}
        changes={changes}
        priceSource={priceSource}
        txCount={transactions.length}
      />

      <main className="max-w-[1440px] mx-auto px-4 md:px-8 py-6 space-y-6">
        <StatsGrid stats={stats} />

        <FilterBar
          filters={filters}
          onChange={setFilters}
          isPaused={isPaused}
          onTogglePause={() => setIsPaused((p) => !p)}
          totalFiltered={filteredTransactions.length}
          totalAll={transactions.length}
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <BubbleViz transactions={filteredTransactions} onSelectTx={setSelectedTx} />
          </div>

          <div className="lg:col-span-2">
            <VolumeChart data={volumeData} />
          </div>
        </div>

        <WhaleFeed transactions={filteredTransactions} onSelectTx={setSelectedTx} />

        <footer className="text-center py-6 text-xs text-[#4a4a6a]">
          <p>
            🐋 <span className="text-[#00d4ff]">WhalePulse</span> — Real-time crypto whale tracker
          </p>
          <p className="mt-1">
            Live prices via CoinGecko • On-chain BTC via Mempool.space • Multi-chain stream
          </p>
        </footer>
      </main>

      <MegaWhaleAlert transaction={megaAlert} onDismiss={dismissAlert} />
      <TxDetailModal transaction={selectedTx} onClose={() => setSelectedTx(null)} />
    </div>
  );
}
