import { COINS, TX_TYPES, EXCHANGES, DEFAULT_PRICES } from './constants';
import { rand, pickRandom } from './utils';
import type { Transaction, VolumeDataPoint, Stats } from './types';

function genAddr(): string {
  const prefixes = ['0x', 'bc1', '1A', '3J', 'T'];
  const hex = '0123456789abcdef';
  let a = pickRandom(prefixes);
  for (let i = 0; i < 34; i++) a += hex[Math.floor(Math.random() * 16)];
  return a;
}

function genHash(): string {
  const hex = '0123456789abcdef';
  let h = '0x';
  for (let i = 0; i < 64; i++) h += hex[Math.floor(Math.random() * 16)];
  return h;
}

function genTx(prices: Record<string, number>): Transaction {
  const coinKey = pickRandom(Object.keys(COINS));
  const coin = COINS[coinKey];
  const price = prices[coinKey] ?? DEFAULT_PRICES[coinKey] ?? 1;

  // Power-law distribution — many small, few mega
  const r = Math.random();
  let usdValue: number;
  if (r < 0.35)      usdValue = rand(100_000, 500_000);
  else if (r < 0.60) usdValue = rand(500_000, 2_000_000);
  else if (r < 0.82) usdValue = rand(2_000_000, 10_000_000);
  else if (r < 0.95) usdValue = rand(10_000_000, 50_000_000);
  else               usdValue = rand(50_000_000, 200_000_000);

  const amount = usdValue / price;

  // Transaction type
  const tRoll = Math.random();
  let txType, fromLabel: string, toLabel: string;
  if (tRoll < 0.30) {
    txType = TX_TYPES.EXCHANGE_INFLOW;
    fromLabel = 'Unknown Wallet';
    toLabel = pickRandom(EXCHANGES);
  } else if (tRoll < 0.60) {
    txType = TX_TYPES.EXCHANGE_OUTFLOW;
    fromLabel = pickRandom(EXCHANGES);
    toLabel = 'Unknown Wallet';
  } else if (tRoll < 0.82) {
    txType = TX_TYPES.WHALE_TRANSFER;
    fromLabel = 'Unknown Wallet';
    toLabel = 'Unknown Wallet';
  } else {
    txType = TX_TYPES.INTER_EXCHANGE;
    fromLabel = pickRandom(EXCHANGES);
    toLabel = pickRandom(EXCHANGES.filter(e => e !== fromLabel));
  }

  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    timestamp: new Date().toISOString(),
    coin: coinKey,
    coinName: coin.name,
    coinColor: coin.color,
    coinIcon: coin.icon,
    amount,
    usdValue,
    from: genAddr(),
    to: genAddr(),
    fromLabel,
    toLabel,
    txType,
    hash: genHash(),
  };
}

export function generateInitialTransactions(prices: Record<string, number>, count = 30): Transaction[] {
  const txs: Transaction[] = [];
  for (let i = 0; i < count; i++) {
    const tx = genTx(prices);
    tx.timestamp = new Date(Date.now() - Math.floor(Math.random() * 3_600_000)).toISOString();
    txs.push(tx);
  }
  return txs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

export function generateNewTransaction(prices: Record<string, number>): Transaction {
  return genTx(prices);
}

export function calculateStats(transactions: Transaction[]): Stats {
  if (!transactions.length) return {
    totalVolume: 0, transactionCount: 0, biggestTransaction: 0,
    avgSize: 0, exchangeInflow: 0, exchangeOutflow: 0,
    whaleCount: 0, megaWhaleCount: 0, netFlow: 0,
  };
  const totalVolume = transactions.reduce((s, t) => s + t.usdValue, 0);
  const biggest = Math.max(...transactions.map(t => t.usdValue));
  const inflow = transactions.filter(t => t.txType.label === 'Exchange Inflow').reduce((s, t) => s + t.usdValue, 0);
  const outflow = transactions.filter(t => t.txType.label === 'Exchange Outflow').reduce((s, t) => s + t.usdValue, 0);
  return {
    totalVolume,
    transactionCount: transactions.length,
    biggestTransaction: biggest,
    avgSize: totalVolume / transactions.length,
    exchangeInflow: inflow,
    exchangeOutflow: outflow,
    whaleCount: transactions.filter(t => t.usdValue >= 1_000_000).length,
    megaWhaleCount: transactions.filter(t => t.usdValue >= 10_000_000).length,
    netFlow: outflow - inflow,
  };
}

export function generateVolumeData(): VolumeDataPoint[] {
  const data: VolumeDataPoint[] = [];
  const now = Date.now();
  for (let i = 23; i >= 0; i--) {
    const hour = new Date(now - i * 3_600_000);
    const h = hour.getUTCHours();
    const mult = (h >= 13 && h <= 21) ? 1.8 : (h >= 8 && h <= 13) ? 1.4 : 0.7;
    data.push({
      time: hour.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      volume: Math.floor(rand(500, 2000) * mult),
      whales: Math.floor(rand(5, 30) * mult),
      inflow: Math.floor(rand(200, 800) * mult),
      outflow: Math.floor(rand(200, 800) * mult),
    });
  }
  return data;
}
