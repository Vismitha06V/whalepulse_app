import { NextResponse } from 'next/server';
import { COINS, TX_TYPES, DEFAULT_PRICES } from '@/lib/constants';
import type { Transaction } from '@/lib/types';

interface MempoolTx {
  txid: string;
  fee: number;
  vsize: number;
  value: number;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const btcPrice = Number(searchParams.get('btcPrice')) || DEFAULT_PRICES.BTC;

  const liveTxs: Transaction[] = [];

  try {
    const res = await fetch('https://mempool.space/api/mempool/recent', {
      cache: 'no-store',
    });

    if (res.ok) {
      const data: MempoolTx[] = await res.json();
      const btcCoin = COINS.BTC;

      for (const tx of data) {
        const btcAmount = tx.value / 1e8;
        const usdValue = btcAmount * btcPrice;

        // Include real BTC transfers >= $50,000
        if (usdValue >= 50_000) {
          liveTxs.push({
            id: 'btc-' + tx.txid.slice(0, 12),
            timestamp: new Date().toISOString(),
            coin: 'BTC',
            coinName: btcCoin.name,
            coinColor: btcCoin.color,
            coinIcon: btcCoin.icon,
            amount: btcAmount,
            usdValue,
            from: tx.txid.slice(0, 10) + '…',
            to: 'Bitcoin Mempool',
            fromLabel: 'On-Chain Wallet',
            toLabel: 'Bitcoin Network',
            txType: TX_TYPES.WHALE_TRANSFER,
            hash: tx.txid,
            isLive: true,
            explorerUrl: `https://mempool.space/tx/${tx.txid}`,
          });
        }
      }
    }
  } catch {
    // Graceful fallback if mempool.space is unreachable
  }

  return NextResponse.json({
    transactions: liveTxs,
    count: liveTxs.length,
    source: liveTxs.length > 0 ? 'mempool.space' : 'none',
  });
}
