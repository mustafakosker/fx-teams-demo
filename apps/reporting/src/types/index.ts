import type { CurrencyPair, AlertStatus, Direction, Tenor } from '@eliza/shared';

// ─── Reporting-specific types ────────────────────────────────────

export interface DailyMetrics {
  date: string;
  notificationsSent: number;
  tradesExecuted: number;
  tradesAccepted: number;
  tradesRejected: number;
  tradesExpired: number;
  totalNotionalUsd: number;
  avgResponseTimeSec: number;
  aiRecommendationsTotal: number;
  aiRecommendationsAccepted: number;
  activeUsers: number;
}

export interface ExecutionRecord {
  id: string;
  timestamp: string;
  currencyPair: CurrencyPair;
  clientName: string;
  clientGroupId: string;
  direction: Direction;
  nearLegTenor: Tenor;
  farLegTenor: Tenor;
  notional: number;
  nearLegRate: number;
  farLegRate: number;
  swapPoints: number;
  midMarketRate: number;
  status: AlertStatus;
  responseTimeSec: number;
  dealRef: string | null;
}

export interface NotificationRecord {
  id: string;
  timestamp: string;
  clientName: string;
  clientGroupId: string;
  currencyPair: CurrencyPair;
  notional: number;
  deliveryStatus: 'delivered' | 'clicked' | 'dismissed' | 'expired';
  channel: 'teams_toast' | 'teams_activity' | 'email_digest' | 'mobile_push';
  traderAction: 'viewed' | 'priced' | 'accepted' | 'rejected' | 'ignored';
  responseTimeSec: number;
}

export interface AIRecommendation {
  id: string;
  timestamp: string;
  currencyPair: CurrencyPair;
  clientName: string;
  recommendedAction: 'accept' | 'reject' | 'hold';
  confidence: number;
  outcome: 'accepted' | 'rejected' | 'ignored';
  feedbackScore: number | null; // 1-5 stars
}

export interface TraderActivity {
  id: string;
  name: string;
  desk: string;
  notificationsReceived: number;
  pricesRequested: number;
  tradesExecuted: number;
  avgResponseTimeSec: number;
  totalNotionalUsd: number;
  lastActive: string;
}

export interface HourlyActivity {
  hour: number;
  actions: number;
}

export interface DateRange {
  from: Date;
  to: Date;
}

export interface FilterState {
  dateRange: DateRange;
  currencyPairs: CurrencyPair[];
  clients: string[];
}
