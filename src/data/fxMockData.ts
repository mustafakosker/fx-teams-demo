import type { CurrencyPair, Tenor, Direction, FxRollAlert, FxSwapPrice, TradeConfirmation, ToastNotification } from '../types';

// ─── Constants ───────────────────────────────────────────────────

export const CURRENCY_PAIRS: CurrencyPair[] = [
  'EUR/USD', 'GBP/USD', 'USD/JPY', 'EUR/GBP', 'AUD/USD',
  'NZD/USD', 'USD/CHF', 'USD/CAD', 'EUR/JPY', 'GBP/JPY',
];

export const CLIENT_POOL = [
  { id: 'ACG-12345', name: 'Goldman Sachs Treasury' },
  { id: 'ACG-67890', name: 'JP Morgan FX Desk' },
  { id: 'ACG-11223', name: 'Citadel Securities' },
  { id: 'ACG-44556', name: 'BlackRock Investment Mgmt' },
  { id: 'ACG-77889', name: 'Bridgewater Associates' },
  { id: 'ACG-99001', name: 'Deutsche Bank AG London' },
  { id: 'ACG-33445', name: 'Barclays Capital FX' },
  { id: 'ACG-55667', name: 'HSBC Global Markets' },
  { id: 'ACG-22334', name: 'Morgan Stanley FX Trading' },
  { id: 'ACG-88990', name: 'UBS Wealth Management' },
] as const;

const TENOR_PAIRS: [Tenor, Tenor][] = [
  ['SPOT', '1W'], ['SPOT', '1M'], ['SPOT', '3M'], ['SPOT', '6M'], ['SPOT', '1Y'],
  ['1W', '1M'], ['1W', '3M'], ['1M', '3M'], ['1M', '6M'], ['3M', '6M'],
  ['3M', '1Y'], ['6M', '1Y'], ['1M', '1Y'],
];

const BASE_RATES: Record<CurrencyPair, number> = {
  'EUR/USD': 1.0845, 'GBP/USD': 1.2650, 'USD/JPY': 149.50,
  'EUR/GBP': 0.8570, 'AUD/USD': 0.6580, 'NZD/USD': 0.6120,
  'USD/CHF': 0.8820, 'USD/CAD': 1.3550, 'EUR/JPY': 162.10,
  'GBP/JPY': 189.00,
};

const TENOR_DAYS: Record<Tenor, number> = {
  'SPOT': 2, '1W': 7, '2W': 14, '1M': 30, '2M': 60,
  '3M': 90, '6M': 180, '9M': 270, '1Y': 365,
};

const NOTIONAL_TIERS = [1, 2, 3, 5, 7, 10, 15, 20, 25, 30, 50, 75, 100];

// ─── Helpers ─────────────────────────────────────────────────────

let alertCounter = 0;
let dealCounter = 1000;

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function isJpyPair(pair: CurrencyPair): boolean {
  return pair.includes('JPY');
}

export function getDealtCurrency(pair: CurrencyPair): string {
  return pair.split('/')[0];
}

export function tenorToDate(tenor: Tenor): string {
  const now = new Date();
  const days = TENOR_DAYS[tenor];
  const date = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
  return date.toISOString().split('T')[0];
}

export function formatNotional(amount: number): string {
  if (amount >= 1_000_000) {
    const m = amount / 1_000_000;
    return `${m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)}M`;
  }
  return amount.toLocaleString();
}

export function formatNotionalFull(amount: number): string {
  return amount.toLocaleString('en-US');
}

export function formatRate(rate: number, pair: CurrencyPair): string {
  const decimals = isJpyPair(pair) ? 2 : 4;
  return rate.toFixed(decimals);
}

export function formatSwapPoints(points: number): string {
  const sign = points >= 0 ? '+' : '';
  return `${sign}${points.toFixed(2)}`;
}

export function formatRelativeTime(timestamp: string): string {
  const now = Date.now();
  const then = new Date(timestamp).getTime();
  const diffSec = Math.floor((now - then) / 1000);

  if (diffSec < 10) return 'just now';
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} min ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return `${Math.floor(diffHr / 24)}d ago`;
}

// ─── Generators ──────────────────────────────────────────────────

export function generateFxRollAlert(): FxRollAlert {
  const id = `fxr-${++alertCounter}-${Date.now()}`;
  const client = pick(CLIENT_POOL);
  const pair = pick(CURRENCY_PAIRS);
  const [nearTenor, farTenor] = pick(TENOR_PAIRS);
  const notionalM = pick(NOTIONAL_TIERS);
  const notional = notionalM * 1_000_000;
  const nearDir: Direction = Math.random() > 0.5 ? 'Buy' : 'Sell';
  const farDir: Direction = nearDir === 'Buy' ? 'Sell' : 'Buy';
  const dealtCcy = getDealtCurrency(pair);

  return {
    id,
    clientName: `${client.id} | ${client.name}`,
    clientGroupId: client.id,
    currencyPair: pair,
    dealtCurrency: dealtCcy,
    notional,
    nearLeg: {
      date: tenorToDate(nearTenor),
      tenor: nearTenor,
      direction: nearDir,
      amount: notional,
    },
    farLeg: {
      date: tenorToDate(farTenor),
      tenor: farTenor,
      direction: farDir,
      amount: notional,
    },
    status: 'new',
    createdAt: new Date().toISOString(),
    isRead: false,
  };
}

export function generateFxSwapPrice(alert: FxRollAlert): FxSwapPrice {
  const baseRate = BASE_RATES[alert.currencyPair];
  const jpyPair = isJpyPair(alert.currencyPair);

  const nearDays = TENOR_DAYS[alert.nearLeg.tenor];
  const farDays = TENOR_DAYS[alert.farLeg.tenor];
  const daysDiff = farDays - nearDays;

  const pipMultiplier = jpyPair ? 0.01 : 0.0001;
  const baseSwapPips = daysDiff * randomBetween(0.02, 0.15);
  const swapPoints = Math.round(baseSwapPips * 100) / 100;
  const swapPointsInRate = swapPoints * pipMultiplier;

  const nearLegRate = baseRate + randomBetween(-0.002, 0.002) * (jpyPair ? 100 : 1);
  const farLegRate = nearLegRate + swapPointsInRate;
  const allInRate = (nearLegRate + farLegRate) / 2;
  const spread = Math.round(randomBetween(0.5, 3.0) * 10) / 10;

  const divisor = jpyPair ? 100 : 10000;
  const now = new Date();

  return {
    alertId: alert.id,
    nearLegRate: Math.round(nearLegRate * divisor) / divisor,
    farLegRate: Math.round(farLegRate * divisor) / divisor,
    swapPoints,
    allInRate: Math.round(allInRate * divisor) / divisor,
    bidOfferSpread: spread,
    validUntil: new Date(now.getTime() + 15000).toISOString(),
    createdAt: now.toISOString(),
  };
}

export function generateTradeConfirmation(alert: FxRollAlert, price: FxSwapPrice): TradeConfirmation {
  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  const dealRef = `FXR-${dateStr}-${String(++dealCounter).padStart(5, '0')}`;

  return {
    alertId: alert.id,
    dealRef,
    executedAt: now.toISOString(),
    nearLegRate: price.nearLegRate,
    farLegRate: price.farLegRate,
    swapPoints: price.swapPoints,
    status: 'confirmed',
  };
}

export function generateToastNotification(alert: FxRollAlert): ToastNotification {
  return {
    id: `toast-${alert.id}`,
    alertId: alert.id,
    title: 'FX Roll Alert',
    summary: `${alert.currencyPair} ${formatNotional(alert.notional)} ${alert.dealtCurrency} | ${alert.clientGroupId}`,
    createdAt: alert.createdAt,
    dismissed: false,
  };
}

export function resetCounters() {
  alertCounter = 0;
  dealCounter = 1000;
}
