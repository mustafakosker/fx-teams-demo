import type {
  DailyMetrics,
  ExecutionRecord,
  NotificationRecord,
  AIRecommendation,
  TraderActivity,
  HourlyActivity,
} from '../types';
import type { Direction } from '@eliza/shared';
import {
  CURRENCY_PAIRS,
  CLIENT_POOL,
  BASE_RATES,
  TENOR_PAIRS,
  NOTIONAL_TIERS,
} from '@eliza/shared';
import { format, subDays } from 'date-fns';

// ─── Seeded PRNG (Mulberry32) ───────────────────────────────────
// Deterministic random number generator so data stays stable across refreshes.

const SEED = 20240315;

function mulberry32(seed: number): () => number {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(SEED);

// ─── Helper Functions ───────────────────────────────────────────

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(rand() * arr.length)];
}

function randomBetween(min: number, max: number): number {
  return min + rand() * (max - min);
}

function randomInt(min: number, max: number): number {
  return Math.floor(randomBetween(min, max + 1));
}

function weightedPick<T>(options: [T, number][]): T {
  const total = options.reduce((sum, [, w]) => sum + w, 0);
  let r = rand() * total;
  for (const [value, weight] of options) {
    r -= weight;
    if (r <= 0) return value;
  }
  return options[options.length - 1][0];
}

// ─── Date Range ─────────────────────────────────────────────────

const today = new Date(2024, 2, 15); // Fixed reference date for determinism

function dayDate(daysAgo: number): Date {
  return subDays(today, daysAgo);
}

function formatDay(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

function formatTimestamp(date: Date): string {
  return format(date, "yyyy-MM-dd'T'HH:mm:ss");
}

// ─── Trader Names ───────────────────────────────────────────────

const TRADER_NAMES = [
  { name: 'James Hartley', desk: 'G10 Spot' },
  { name: 'Yuki Tanaka', desk: 'G10 Forwards' },
  { name: 'Sarah Chen', desk: 'EM FX' },
  { name: 'Raj Patel', desk: 'G10 Spot' },
  { name: 'Oliver Schmidt', desk: 'Options Desk' },
  { name: 'Elena Rodriguez', desk: 'G10 Forwards' },
  { name: 'Marcus Johnson', desk: 'EM FX' },
  { name: 'Anika Larsson', desk: 'G10 Spot' },
  { name: 'David Kim', desk: 'Options Desk' },
  { name: 'Fatima Al-Rashid', desk: 'G10 Forwards' },
  { name: 'Thomas Brennan', desk: 'EM FX' },
  { name: 'Priya Sharma', desk: 'G10 Spot' },
];

// ─── Generate Daily Metrics ─────────────────────────────────────

function generateDailyMetrics(): DailyMetrics[] {
  const metrics: DailyMetrics[] = [];

  for (let i = 89; i >= 0; i--) {
    const date = dayDate(i);
    const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

    // Weekend reduction factor
    const weekendFactor = isWeekend ? 0.25 : 1.0;

    // Slight trend upward over 90 days
    const trendFactor = 1.0 + (89 - i) * 0.002;

    const notificationsSent = Math.round(
      randomBetween(15, 45) * weekendFactor * trendFactor
    );
    const tradesExecuted = Math.round(
      randomBetween(8, 30) * weekendFactor * trendFactor
    );

    // Acceptance rate: 60-75% of executed
    const acceptRate = randomBetween(0.60, 0.75);
    const rejectRate = randomBetween(0.15, 0.25);
    const tradesAccepted = Math.round(tradesExecuted * acceptRate);
    const tradesRejected = Math.round(tradesExecuted * rejectRate);
    const tradesExpired = Math.max(0, tradesExecuted - tradesAccepted - tradesRejected);

    const totalNotionalUsd = Math.round(
      randomBetween(50_000_000, 500_000_000) * weekendFactor * trendFactor
    );
    const avgResponseTimeSec = Math.round(randomBetween(8, 45) * 10) / 10;

    const aiRecommendationsTotal = notificationsSent;
    const aiAcceptRate = randomBetween(0.65, 0.80);
    const aiRecommendationsAccepted = Math.round(aiRecommendationsTotal * aiAcceptRate);

    const activeUsers = isWeekend ? randomInt(1, 4) : randomInt(5, 15);

    metrics.push({
      date: formatDay(date),
      notificationsSent,
      tradesExecuted,
      tradesAccepted,
      tradesRejected,
      tradesExpired,
      totalNotionalUsd,
      avgResponseTimeSec,
      aiRecommendationsTotal,
      aiRecommendationsAccepted,
      activeUsers,
    });
  }

  return metrics;
}

// ─── Generate Execution Records ─────────────────────────────────

function generateExecutionRecords(): ExecutionRecord[] {
  const records: ExecutionRecord[] = [];
  let counter = 0;

  for (let i = 0; i < 600; i++) {
    const daysAgo = randomInt(0, 89);
    const date = dayDate(daysAgo);
    const hour = randomInt(6, 22);
    const minute = randomInt(0, 59);
    const second = randomInt(0, 59);
    const timestamp = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      hour,
      minute,
      second
    );

    const pair = pick(CURRENCY_PAIRS);
    const client = pick(CLIENT_POOL);
    const tenorPair = pick(TENOR_PAIRS);
    const direction: Direction = rand() > 0.5 ? 'Buy' : 'Sell';
    const notionalTier = pick(NOTIONAL_TIERS);
    const notional = notionalTier * 1_000_000;

    const baseRate = BASE_RATES[pair];
    const spread = baseRate * randomBetween(0.0001, 0.0015);
    const nearLegRate = Math.round((baseRate + randomBetween(-spread, spread)) * 100000) / 100000;
    const swapPoints = Math.round(randomBetween(-50, 50) * 10) / 10;
    const farLegRate = Math.round((nearLegRate + swapPoints / 10000) * 100000) / 100000;
    const midMarketRate = Math.round(((nearLegRate + farLegRate) / 2) * 100000) / 100000;

    // Status distribution: ~65% accepted, ~20% rejected, ~15% expired
    const statusRoll = rand();
    let status: 'accepted' | 'rejected' | 'expired';
    if (statusRoll < 0.65) {
      status = 'accepted';
    } else if (statusRoll < 0.85) {
      status = 'rejected';
    } else {
      status = 'expired';
    }

    const responseTimeSec = Math.round(randomBetween(5, 120) * 10) / 10;

    counter++;
    const dateStr = format(timestamp, 'yyyyMMdd');
    const dealRef = status === 'accepted' ? `FXR-${dateStr}-${String(counter).padStart(4, '0')}` : null;

    records.push({
      id: `exec-${String(i + 1).padStart(4, '0')}`,
      timestamp: formatTimestamp(timestamp),
      currencyPair: pair,
      clientName: client.name,
      clientGroupId: client.id,
      direction,
      nearLegTenor: tenorPair[0],
      farLegTenor: tenorPair[1],
      notional,
      nearLegRate,
      farLegRate,
      swapPoints,
      midMarketRate,
      status,
      responseTimeSec,
      dealRef,
    });
  }

  // Sort by timestamp
  records.sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  return records;
}

// ─── Generate Notification Records ──────────────────────────────

function generateNotificationRecords(): NotificationRecord[] {
  const records: NotificationRecord[] = [];

  for (let i = 0; i < 800; i++) {
    const daysAgo = randomInt(0, 89);
    const date = dayDate(daysAgo);
    const hour = randomInt(6, 22);
    const minute = randomInt(0, 59);
    const second = randomInt(0, 59);
    const timestamp = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      hour,
      minute,
      second
    );

    const client = pick(CLIENT_POOL);
    const pair = pick(CURRENCY_PAIRS);
    const notionalTier = pick(NOTIONAL_TIERS);
    const notional = notionalTier * 1_000_000;

    // deliveryStatus: 70% delivered, 15% clicked, 10% dismissed, 5% expired
    const deliveryStatus = weightedPick<NotificationRecord['deliveryStatus']>([
      ['delivered', 70],
      ['clicked', 15],
      ['dismissed', 10],
      ['expired', 5],
    ]);

    // channel: 60% teams_toast, 20% teams_activity, 10% email_digest, 10% mobile_push
    const channel = weightedPick<NotificationRecord['channel']>([
      ['teams_toast', 60],
      ['teams_activity', 20],
      ['email_digest', 10],
      ['mobile_push', 10],
    ]);

    // traderAction aligned with delivery status
    let traderAction: NotificationRecord['traderAction'];
    if (deliveryStatus === 'expired') {
      traderAction = 'ignored';
    } else if (deliveryStatus === 'dismissed') {
      traderAction = weightedPick([
        ['viewed', 50],
        ['ignored', 50],
      ]);
    } else if (deliveryStatus === 'clicked') {
      traderAction = weightedPick([
        ['priced', 40],
        ['accepted', 35],
        ['rejected', 25],
      ]);
    } else {
      // delivered
      traderAction = weightedPick([
        ['viewed', 40],
        ['priced', 25],
        ['accepted', 15],
        ['rejected', 10],
        ['ignored', 10],
      ]);
    }

    const responseTimeSec =
      traderAction === 'ignored'
        ? 0
        : Math.round(randomBetween(3, 180) * 10) / 10;

    records.push({
      id: `notif-${String(i + 1).padStart(4, '0')}`,
      timestamp: formatTimestamp(timestamp),
      clientName: client.name,
      clientGroupId: client.id,
      currencyPair: pair,
      notional,
      deliveryStatus,
      channel,
      traderAction,
      responseTimeSec,
    });
  }

  records.sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  return records;
}

// ─── Generate AI Recommendations ────────────────────────────────

function generateAIRecommendations(): AIRecommendation[] {
  const records: AIRecommendation[] = [];

  for (let i = 0; i < 500; i++) {
    const daysAgo = randomInt(0, 89);
    const date = dayDate(daysAgo);
    const hour = randomInt(6, 22);
    const minute = randomInt(0, 59);
    const second = randomInt(0, 59);
    const timestamp = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      hour,
      minute,
      second
    );

    const pair = pick(CURRENCY_PAIRS);
    const client = pick(CLIENT_POOL);

    // recommendedAction: 55% accept, 25% reject, 20% hold
    const recommendedAction = weightedPick<AIRecommendation['recommendedAction']>([
      ['accept', 55],
      ['reject', 25],
      ['hold', 20],
    ]);

    const confidence = Math.round(randomBetween(0.6, 0.98) * 100) / 100;

    // outcome roughly correlates with recommendation
    let outcome: AIRecommendation['outcome'];
    if (recommendedAction === 'accept') {
      outcome = weightedPick([
        ['accepted', 70],
        ['rejected', 15],
        ['ignored', 15],
      ]);
    } else if (recommendedAction === 'reject') {
      outcome = weightedPick([
        ['accepted', 20],
        ['rejected', 60],
        ['ignored', 20],
      ]);
    } else {
      // hold
      outcome = weightedPick([
        ['accepted', 30],
        ['rejected', 30],
        ['ignored', 40],
      ]);
    }

    // 60% have feedback scores, distributed 1-5 with mean ~3.8
    let feedbackScore: number | null = null;
    if (rand() < 0.60) {
      // Weighted towards higher scores (mean ~3.8)
      feedbackScore = weightedPick<number>([
        [1, 3],
        [2, 7],
        [3, 20],
        [4, 40],
        [5, 30],
      ]);
    }

    records.push({
      id: `ai-${String(i + 1).padStart(4, '0')}`,
      timestamp: formatTimestamp(timestamp),
      currencyPair: pair,
      clientName: client.name,
      recommendedAction,
      confidence,
      outcome,
      feedbackScore,
    });
  }

  records.sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  return records;
}

// ─── Generate Trader Activity ───────────────────────────────────

function generateTraderActivity(): TraderActivity[] {
  return TRADER_NAMES.map((trader, idx) => {
    const notificationsReceived = randomInt(50, 300);
    const pricesRequested = Math.round(notificationsReceived * randomBetween(0.5, 0.8));
    const tradesExecuted = Math.round(pricesRequested * randomBetween(0.4, 0.7));
    const avgResponseTimeSec = Math.round(randomBetween(10, 60) * 10) / 10;
    const totalNotionalUsd = Math.round(
      tradesExecuted * randomBetween(5_000_000, 50_000_000)
    );

    // Last active within last 7 days
    const lastActiveDate = dayDate(randomInt(0, 6));
    const lastActiveHour = randomInt(7, 18);
    const lastActive = new Date(
      lastActiveDate.getFullYear(),
      lastActiveDate.getMonth(),
      lastActiveDate.getDate(),
      lastActiveHour,
      randomInt(0, 59),
      randomInt(0, 59)
    );

    return {
      id: `trader-${String(idx + 1).padStart(3, '0')}`,
      name: trader.name,
      desk: trader.desk,
      notificationsReceived,
      pricesRequested,
      tradesExecuted,
      avgResponseTimeSec,
      totalNotionalUsd,
      lastActive: formatTimestamp(lastActive),
    };
  });
}

// ─── Generate Hourly Activity ───────────────────────────────────

function generateHourlyActivity(): HourlyActivity[] {
  const hours: HourlyActivity[] = [];

  // Peak during London hours (7-16 UTC), lower outside
  const hourWeights: Record<number, number> = {
    0: 0.05, 1: 0.03, 2: 0.02, 3: 0.03, 4: 0.05,
    5: 0.10, 6: 0.20, 7: 0.55, 8: 0.80, 9: 0.92,
    10: 1.00, 11: 0.95, 12: 0.75, 13: 0.88, 14: 0.93,
    15: 0.85, 16: 0.60, 17: 0.35, 18: 0.20, 19: 0.12,
    20: 0.08, 21: 0.06, 22: 0.04, 23: 0.04,
  };

  const peakActions = randomInt(180, 280);

  for (let hour = 0; hour < 24; hour++) {
    const weight = hourWeights[hour] ?? 0.05;
    const actions = Math.round(peakActions * weight * randomBetween(0.85, 1.15));
    hours.push({ hour, actions });
  }

  return hours;
}

// ─── Export Generated Data ──────────────────────────────────────

export const dailyMetrics: DailyMetrics[] = generateDailyMetrics();
export const executionRecords: ExecutionRecord[] = generateExecutionRecords();
export const notificationRecords: NotificationRecord[] = generateNotificationRecords();
export const aiRecommendations: AIRecommendation[] = generateAIRecommendations();
export const traderActivity: TraderActivity[] = generateTraderActivity();
export const hourlyActivity: HourlyActivity[] = generateHourlyActivity();
