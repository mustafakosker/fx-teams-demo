export type Status = 'available' | 'away' | 'busy' | 'dnd' | 'offline';

export interface User {
  id: string;
  name: string;
  avatar?: string;
  status: Status;
  title?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  reactions?: { emoji: string; count: number }[];
  replyCount?: number;
}

export interface Chat {
  id: string;
  type: 'oneOnOne' | 'group';
  participants: User[];
  name?: string;
  messages: ChatMessage[];
  unreadCount: number;
  lastActivity: string;
}

export interface Channel {
  id: string;
  name: string;
}

export interface Team {
  id: string;
  name: string;
  color: string;
  channels: Channel[];
}

export interface ActivityItem {
  id: string;
  type: 'mention' | 'reply' | 'reaction';
  actor: User;
  summary: string;
  timestamp: string;
  isRead: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  organizer: User;
  isOnline: boolean;
}

export interface RecentCall {
  id: string;
  contact: User;
  direction: 'incoming' | 'outgoing' | 'missed';
  timestamp: string;
  duration?: string;
}

export interface RecentFile {
  id: string;
  name: string;
  type: 'docx' | 'xlsx' | 'pptx' | 'pdf' | 'image';
  modifiedBy: User;
  modifiedAt: string;
  location: string;
}

export type ViewType = 'activity' | 'chat' | 'teams' | 'calendar' | 'calls' | 'files' | 'fxroll';

// ─── FX Roll Types ───────────────────────────────────────────────

export type CurrencyPair =
  | 'EUR/USD' | 'GBP/USD' | 'USD/JPY' | 'EUR/GBP' | 'AUD/USD'
  | 'NZD/USD' | 'USD/CHF' | 'USD/CAD' | 'EUR/JPY' | 'GBP/JPY';

export type Tenor = 'SPOT' | '1W' | '2W' | '1M' | '2M' | '3M' | '6M' | '9M' | '1Y';

export type Direction = 'Buy' | 'Sell';

export type AlertStatus = 'new' | 'viewed' | 'priced' | 'accepted' | 'rejected' | 'expired';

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
