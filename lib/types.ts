export interface TransactionType {
  label: string;
  color: string;
  description: string;
}

export interface Transaction {
  id: string;
  timestamp: string;
  coin: string;
  coinName: string;
  coinColor: string;
  coinIcon: string;
  amount: number;
  usdValue: number;
  from: string;
  to: string;
  fromLabel: string;
  toLabel: string;
  txType: TransactionType;
  hash: string;
  isLive?: boolean;
  explorerUrl?: string;
}

export interface WhaleTier {
  min: number;
  max: number;
  label: string;
  emoji: string;
  color: string;
}

export interface CoinInfo {
  name: string;
  symbol: string;
  color: string;
  icon: string;
}

export interface PriceData {
  [key: string]: number;
}

export interface PriceChanges {
  [key: string]: number;
}

export interface Stats {
  totalVolume: number;
  transactionCount: number;
  biggestTransaction: number;
  avgSize: number;
  exchangeInflow: number;
  exchangeOutflow: number;
  whaleCount: number;
  megaWhaleCount: number;
  netFlow: number;
}

export interface VolumeDataPoint {
  time: string;
  volume: number;
  whales: number;
  inflow: number;
  outflow: number;
}
