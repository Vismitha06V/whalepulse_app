import { NextResponse } from 'next/server';
import { DEFAULT_PRICES } from '@/lib/constants';

let cachedPrices: Record<string, number> = { ...DEFAULT_PRICES };
let cachedChanges: Record<string, number> = { BTC: 0, ETH: 0, SOL: 0, XRP: 0, USDT: 0 };
let lastFetch = 0;

export async function GET() {
  const now = Date.now();
  if (now - lastFetch < 25_000) {
    return NextResponse.json({
      prices: cachedPrices,
      changes: cachedChanges,
      source: 'coingecko-cache',
      updatedAt: new Date(lastFetch).toISOString(),
    });
  }

  try {
    const res = await fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana,ripple,tether&vs_currencies=usd&include_24hr_change=true',
      { next: { revalidate: 30 } }
    );

    if (!res.ok) {
      throw new Error(`CoinGecko responded with ${res.status}`);
    }

    const data = await res.json();

    cachedPrices = {
      BTC: data.bitcoin?.usd ?? DEFAULT_PRICES.BTC,
      ETH: data.ethereum?.usd ?? DEFAULT_PRICES.ETH,
      SOL: data.solana?.usd ?? DEFAULT_PRICES.SOL,
      XRP: data.ripple?.usd ?? DEFAULT_PRICES.XRP,
      USDT: data.tether?.usd ?? 1,
    };

    cachedChanges = {
      BTC: data.bitcoin?.usd_24h_change ?? 0,
      ETH: data.ethereum?.usd_24h_change ?? 0,
      SOL: data.solana?.usd_24h_change ?? 0,
      XRP: data.ripple?.usd_24h_change ?? 0,
      USDT: data.tether?.usd_24h_change ?? 0,
    };

    lastFetch = now;

    return NextResponse.json({
      prices: cachedPrices,
      changes: cachedChanges,
      source: 'coingecko-live',
      updatedAt: new Date(now).toISOString(),
    });
  } catch {
    return NextResponse.json({
      prices: cachedPrices,
      changes: cachedChanges,
      source: 'fallback',
      updatedAt: new Date().toISOString(),
    });
  }
}
