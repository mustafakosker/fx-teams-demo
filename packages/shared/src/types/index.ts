// ─── FX Roll Types (shared across demo-client and reporting) ────

export type CurrencyPair =
  | 'EUR/USD' | 'GBP/USD' | 'USD/JPY' | 'EUR/GBP' | 'AUD/USD'
  | 'NZD/USD' | 'USD/CHF' | 'USD/CAD' | 'EUR/JPY' | 'GBP/JPY';

export type Tenor = 'SPOT' | '1W' | '2W' | '1M' | '2M' | '3M' | '6M' | '9M' | '1Y';

export type Direction = 'Buy' | 'Sell';

export type AlertStatus = 'new' | 'viewed' | 'priced' | 'accepted' | 'rejected' | 'expired' | 'dismissed';

export interface FxRollAlert {
  id: string;
  clientName: string;
  clientGroupId: string;
  currencyPair: CurrencyPair;
  dealtCurrency: string;
  notional: number;
  nearLeg: {
    date: string;
    tenor: Tenor;
    direction: Direction;
    amount: number;
  };
  farLeg: {
    date: string;
    tenor: Tenor;
    direction: Direction;
    amount: number;
  };
  status: AlertStatus;
  createdAt: string;
  isRead: boolean;
}

export interface FxSwapPrice {
  alertId: string;
  nearLegRate: number;
  farLegRate: number;
  swapPoints: number;
  allInRate: number;
  bidOfferSpread: number;
  validUntil: string;
  createdAt: string;
}

export interface TradeConfirmation {
  alertId: string;
  dealRef: string;
  executedAt: string;
  nearLegRate: number;
  farLegRate: number;
  swapPoints: number;
  status: 'confirmed';
}

export interface ToastNotification {
  id: string;
  alertId: string;
  title: string;
  summary: string;
  createdAt: string;
  dismissed: boolean;
}

export type TradingStage =
  | 'detail'
  | 'requesting'
  | 'priced'
  | 'accepting'
  | 'confirmed'
  | 'rejected';

export interface DemoSettings {
  alertFrequencyMin: number;
  alertFrequencyMax: number;
  isRunning: boolean;
}

// ─── Client Pool Type ────────────────────────────────────────────

export interface ClientInfo {
  id: string;
  name: string;
}
