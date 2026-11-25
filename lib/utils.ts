import { WHALE_TIERS } from './constants';
import type { WhaleTier } from './types';

export function formatUSD(value: number): string {
  if (value >= 1e9) return '$' + (value / 1e9).toFixed(2) + 'B';
  if (value >= 1e6) return '$' + (value / 1e6).toFixed(2) + 'M';
  if (value >= 1e3) return '$' + (value / 1e3).toFixed(1) + 'K';
  return '$' + value.toFixed(0);
}

export function formatCrypto(value: number, symbol: string): string {
  if (value >= 10_000) return Math.floor(value).toLocaleString() + ' ' + symbol;
  if (value >= 1) return value.toFixed(4) + ' ' + symbol;
  return value.toFixed(8) + ' ' + symbol;
}

export function formatNumber(value: number): string {
  return value.toLocaleString();
}

export function getWhaleTier(usdValue: number): WhaleTier {
  const tiers = Object.values(WHALE_TIERS).reverse();
  for (const tier of tiers) {
    if (usdValue >= tier.min) return tier;
  }
  return WHALE_TIERS.SHRIMP;
}

export function timeAgo(timestamp: string): string {
  const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);
  if (seconds < 10) return 'just now';
  if (seconds < 60) return seconds + 's ago';
  if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
  if (seconds < 86400) return Math.floor(seconds / 3600) + 'h ago';
  return Math.floor(seconds / 86400) + 'd ago';
}

export function shortenHash(hash: string): string {
  if (!hash || hash.length < 14) return hash;
  return hash.slice(0, 6) + '…' + hash.slice(-4);
}

export function rand(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
