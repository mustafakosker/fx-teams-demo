import { useMemo } from 'react';
import { format } from 'date-fns';
import { Bell, ArrowLeftRight, Target, Clock, Brain, DollarSign } from 'lucide-react';

import KPICard from '../components/cards/KPICard';
import KPIGrid from '../components/cards/KPIGrid';
import TradeExecutionTrend from '../components/charts/TradeExecutionTrend';
import NotificationVolume from '../components/charts/NotificationVolume';
import CurrencyPairVolume from '../components/charts/CurrencyPairVolume';
import ExecutionStatusDonut from '../components/charts/ExecutionStatusDonut';

import { dailyMetrics, executionRecords } from '../data/mockData';

// ─── Helpers ────────────────────────────────────────────────────

function formatNotional(value: number): string {
  if (value >= 1_000_000_000) {
    return `$${(value / 1_000_000_000).toFixed(1)}B`;
  }
  if (value >= 1_000_000) {
    return `$${(value / 1_000_000).toFixed(0)}M`;
  }
  return `$${Intl.NumberFormat('en-US').format(value)}`;
}

function pctChange(recent: number, previous: number): number {
  if (previous === 0) return 0;
  return ((recent - previous) / previous) * 100;
}

// ─── Component ──────────────────────────────────────────────────

export default function OverviewDashboard() {
  // ── KPI computations ────────────────────────────────────────

  const kpis = useMemo(() => {
    const last30 = dailyMetrics.slice(-30);
    const prev30 = dailyMetrics.slice(-60, -30);

    // 1. Total Notifications Sent
    const totalNotifRecent = last30.reduce((s, d) => s + d.notificationsSent, 0);
    const totalNotifPrev = prev30.reduce((s, d) => s + d.notificationsSent, 0);

    // 2. Trade Executions
    const totalTradesRecent = last30.reduce((s, d) => s + d.tradesExecuted, 0);
    const totalTradesPrev = prev30.reduce((s, d) => s + d.tradesExecuted, 0);

    // 3. Execution Success Rate
    const totalAccepted = dailyMetrics.reduce((s, d) => s + d.tradesAccepted, 0);
    const totalExecuted = dailyMetrics.reduce((s, d) => s + d.tradesExecuted, 0);
    const successRate = totalExecuted > 0 ? (totalAccepted / totalExecuted) * 100 : 0;

    // 4. Avg Response Time
    const avgResponseTime =
      dailyMetrics.reduce((s, d) => s + d.avgResponseTimeSec, 0) / dailyMetrics.length;

    // 5. AI Recommendation Accuracy
    const totalAiAccepted = dailyMetrics.reduce((s, d) => s + d.aiRecommendationsAccepted, 0);
    const totalAiTotal = dailyMetrics.reduce((s, d) => s + d.aiRecommendationsTotal, 0);
    const aiAccuracy = totalAiTotal > 0 ? (totalAiAccepted / totalAiTotal) * 100 : 0;

    // 6. Total Notional Volume
    const totalNotional = dailyMetrics.reduce((s, d) => s + d.totalNotionalUsd, 0);

    return {
      totalNotifRecent,
      notifChange: pctChange(totalNotifRecent, totalNotifPrev),
      totalTradesRecent,
      tradesChange: pctChange(totalTradesRecent, totalTradesPrev),
      successRate,
      avgResponseTime,
      aiAccuracy,
      totalNotional,
    };
  }, []);

  // ── Chart data ──────────────────────────────────────────────

  const tradeExecutionTrendData = useMemo(
    () =>
      dailyMetrics.map((d) => ({
        date: format(new Date(d.date), 'MMM dd'),
        accepted: d.tradesAccepted,
        rejected: d.tradesRejected,
        expired: d.tradesExpired,
      })),
    [],
  );

  const notificationVolumeData = useMemo(
    () =>
      dailyMetrics.map((d) => ({
        date: format(new Date(d.date), 'MMM dd'),
        notifications: d.notificationsSent,
      })),
    [],
  );

  const currencyPairVolumeData = useMemo(() => {
    const agg = new Map<string, { volume: number; count: number }>();
    for (const rec of executionRecords) {
      const existing = agg.get(rec.currencyPair) ?? { volume: 0, count: 0 };
      existing.volume += rec.notional;
      existing.count += 1;
      agg.set(rec.currencyPair, existing);
    }
    return Array.from(agg.entries())
      .map(([pair, val]) => ({ pair, volume: val.volume, count: val.count }))
      .sort((a, b) => b.volume - a.volume);
  }, []);

  const executionStatusData = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const rec of executionRecords) {
      counts[rec.status] = (counts[rec.status] ?? 0) + 1;
    }
    return Object.entries(counts).map(([status, count]) => ({ status, count }));
  }, []);

  // ── Render ──────────────────────────────────────────────────

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-white mb-4">Overview Dashboard</h3>

      {/* KPI Cards */}
      <KPIGrid>
        <KPICard
          title="Total Notifications Sent"
          value={Intl.NumberFormat('en-US').format(kpis.totalNotifRecent)}
          change={kpis.notifChange}
          icon={<Bell className="h-5 w-5 text-blue-400" />}
        />
        <KPICard
          title="Trade Executions"
          value={Intl.NumberFormat('en-US').format(kpis.totalTradesRecent)}
          change={kpis.tradesChange}
          icon={<ArrowLeftRight className="h-5 w-5 text-cyan-400" />}
        />
        <KPICard
          title="Execution Success Rate"
          value={kpis.successRate.toFixed(1)}
          suffix="%"
          icon={<Target className="h-5 w-5 text-green-400" />}
        />
        <KPICard
          title="Avg Response Time"
          value={kpis.avgResponseTime.toFixed(1)}
          suffix="s"
          icon={<Clock className="h-5 w-5 text-yellow-400" />}
        />
        <KPICard
          title="AI Recommendation Accuracy"
          value={kpis.aiAccuracy.toFixed(1)}
          suffix="%"
          icon={<Brain className="h-5 w-5 text-purple-400" />}
        />
        <KPICard
          title="Total Notional Volume"
          value={formatNotional(kpis.totalNotional)}
          icon={<DollarSign className="h-5 w-5 text-emerald-400" />}
        />
      </KPIGrid>

      {/* 2x2 Chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <TradeExecutionTrend data={tradeExecutionTrendData} />
        <NotificationVolume data={notificationVolumeData} />
        <CurrencyPairVolume data={currencyPairVolumeData} />
        <ExecutionStatusDonut data={executionStatusData} />
      </div>
    </div>
  );
}
