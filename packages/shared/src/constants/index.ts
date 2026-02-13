import type { CurrencyPair, Tenor, ClientInfo } from '../types/index.ts';

// ─── Currency Pairs ──────────────────────────────────────────────

export const CURRENCY_PAIRS: CurrencyPair[] = [
  'EUR/USD', 'GBP/USD', 'USD/JPY', 'EUR/GBP', 'AUD/USD',
  'NZD/USD', 'USD/CHF', 'USD/CAD', 'EUR/JPY', 'GBP/JPY',
];

// ─── Client Pool ─────────────────────────────────────────────────

export const CLIENT_POOL: readonly ClientInfo[] = [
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

// ─── Tenor Pairs (valid near/far combinations) ──────────────────

export const TENOR_PAIRS: [Tenor, Tenor][] = [
  ['SPOT', '1W'], ['SPOT', '1M'], ['SPOT', '3M'], ['SPOT', '6M'], ['SPOT', '1Y'],
  ['1W', '1M'], ['1W', '3M'], ['1M', '3M'], ['1M', '6M'], ['3M', '6M'],
  ['3M', '1Y'], ['6M', '1Y'], ['1M', '1Y'],
];

// ─── Base Rates ──────────────────────────────────────────────────

export const BASE_RATES: Record<CurrencyPair, number> = {
  'EUR/USD': 1.0845, 'GBP/USD': 1.2650, 'USD/JPY': 149.50,
  'EUR/GBP': 0.8570, 'AUD/USD': 0.6580, 'NZD/USD': 0.6120,
  'USD/CHF': 0.8820, 'USD/CAD': 1.3550, 'EUR/JPY': 162.10,
  'GBP/JPY': 189.00,
};

// ─── Tenor Days ──────────────────────────────────────────────────

export const TENOR_DAYS: Record<Tenor, number> = {
  'SPOT': 2, '1W': 7, '2W': 14, '1M': 30, '2M': 60,
  '3M': 90, '6M': 180, '9M': 270, '1Y': 365,
};

// ─── Notional Tiers (in millions) ───────────────────────────────

export const NOTIONAL_TIERS = [1, 2, 3, 5, 7, 10, 15, 20, 25, 30, 50, 75, 100];
