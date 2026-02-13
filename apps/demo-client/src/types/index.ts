// Re-export shared FX types so existing imports from '../types' still work
export type {
  CurrencyPair,
  Tenor,
  Direction,
  AlertStatus,
  FxRollAlert,
  FxSwapPrice,
  TradeConfirmation,
  ToastNotification,
  TradingStage,
  DemoSettings,
  ClientInfo,
} from '@eliza/shared';

// ─── Demo-client only types (Teams shell) ────────────────────────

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
