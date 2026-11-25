import type { WhaleTier, CoinInfo, TransactionType } from './types';

export const WHALE_TIERS: Record<string, WhaleTier> = {
  SHRIMP:     { min: 100_000,    max: 500_000,       label: 'Shrimp',     emoji: '🦐',   color: '#4a4a6a' },
  DOLPHIN:    { min: 500_000,    max: 1_000_000,     label: 'Dolphin',    emoji: '🐬',   color: '#00d4ff' },
  WHALE:      { min: 1_000_000,  max: 10_000_000,    label: 'Whale',      emoji: '🐋',   color: '#8b5cf6' },
  MEGA_WHALE: { min: 10_000_000, max: 50_000_000,    label: 'Mega Whale', emoji: '🐋🔥', color: '#ff8800' },
  HUMPBACK:   { min: 50_000_000, max: Infinity,      label: 'Humpback',   emoji: '🚨🐋', color: '#ff3366' },
};

export const COINS: Record<string, CoinInfo> = {
  BTC:  { name: 'Bitcoin',   symbol: 'BTC',  color: '#f7931a', icon: '₿' },
  ETH:  { name: 'Ethereum',  symbol: 'ETH',  color: '#627eea', icon: 'Ξ' },
  USDT: { name: 'Tether',    symbol: 'USDT', color: '#26a17b', icon: '$' },
  SOL:  { name: 'Solana',    symbol: 'SOL',  color: '#9945ff', icon: '◎' },
  XRP:  { name: 'Ripple',    symbol: 'XRP',  color: '#00aae4', icon: '✕' },
};

export const TX_TYPES: Record<string, TransactionType> = {
  EXCHANGE_INFLOW:  { label: 'Exchange Inflow',  color: '#ff3366', description: 'Moving to exchange → potential sell' },
  EXCHANGE_OUTFLOW: { label: 'Exchange Outflow', color: '#00ff88', description: 'Moving from exchange → potential buy' },
  WHALE_TRANSFER:   { label: 'Whale Transfer',   color: '#00d4ff', description: 'Wallet → Wallet' },
  INTER_EXCHANGE:   { label: 'Inter-Exchange',   color: '#8b5cf6', description: 'Exchange → Exchange' },
};

export const EXCHANGES = ['Binance', 'Coinbase', 'Kraken', 'Bitfinex', 'OKX', 'Bybit', 'KuCoin'];

export const DEFAULT_PRICES: Record<string, number> = {
  BTC: 97_420,
  ETH: 3_180,
  USDT: 1,
  SOL: 245,
  XRP: 1.42,
};
