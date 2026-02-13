import { useMemo } from 'react';
import { format } from 'date-fns';
import { Card } from '@tremor/react';
import { Users, Activity, Timer } from 'lucide-react';

import KPICard from '../components/cards/KPICard';
import ActiveUsersLine from '../components/charts/ActiveUsersLine';
import HourlyActivityChart from '../components/charts/HourlyActivityChart';
import FeatureUsageChart from '../components/charts/FeatureUsageChart';
import ResponseTimeByTrader from '../components/charts/ResponseTimeByTrader';
import DataTable from '../components/tables/DataTable';

import { dailyMetrics, traderActivity, hourlyActivity } from '../data/mockData';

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

// ─── Component ──────────────────────────────────────────────────

export default function UserActivityReport() {
  // ── KPI computations ────────────────────────────────────────

  const kpis = useMemo(() => {
    const totalActiveTraders = traderActivity.length;

    // Average actions per user per day (approximate):
    // total actions across all daily metrics / (avg active users * days)
    const totalActions = dailyMetrics.reduce(
      (s, d) => s + d.notificationsSent + d.tradesExecuted,
      0,
    );
    const totalActiveUserDays = dailyMetrics.reduce((s, d) => s + d.activeUsers, 0);
    const avgActionsPerUserDay = totalActiveUserDays > 0 ? totalActions / totalActiveUserDays : 0;

    // Average session duration estimate: scale based on avg response time + base activity time
    // Target range ~25-45 minutes
    const avgResponseTime =
      traderActivity.reduce((s, t) => s + t.avgResponseTimeSec, 0) / traderActivity.length;
    const avgSessionMinutes = Math.round(25 + avgResponseTime * 0.35);

    return {
      totalActiveTraders,
      avgActionsPerUserDay: Math.round(avgActionsPerUserDay * 10) / 10,
      avgSessionMinutes,
    };
  }, []);

  // ── Chart data: active users line ───────────────────────────

  const activeUsersData = useMemo(
    () =>
      dailyMetrics.map((d) => ({
        date: format(new Date(d.date), 'MMM dd'),
        users: d.activeUsers,
      })),
    [],
  );

  // ── Chart data: hourly activity ─────────────────────────────

  const hourlyData = useMemo(
    () =>
      hourlyActivity.map((h) => ({
        hour: `${String(h.hour).padStart(2, '0')}:00`,
        actions: h.actions,
      })),
    [],
  );

  // ── Chart data: feature usage ───────────────────────────────

  const featureUsageData = useMemo(() => {
    const totals = traderActivity.reduce(
      (acc, t) => {
        acc.notifications += t.notificationsReceived;
        acc.prices += t.pricesRequested;
        acc.trades += t.tradesExecuted;
        return acc;
      },
      { notifications: 0, prices: 0, trades: 0 },
    );

    return [
      { feature: 'Notifications Viewed', count: totals.notifications },
      { feature: 'Prices Requested', count: totals.prices },
      { feature: 'Trades Executed', count: totals.trades },
    ];
  }, []);

  // ── Chart data: response time by trader ─────────────────────

  const responseTimeData = useMemo(
    () =>
      [...traderActivity]
        .sort((a, b) => a.avgResponseTimeSec - b.avgResponseTimeSec)
        .map((t) => ({
          trader: t.name.split(' ')[0],
          avgTime: t.avgResponseTimeSec,
        })),
    [],
  );

  // ── Table data: trader leaderboard ──────────────────────────

  const leaderboardData = useMemo(() => {
    const sorted = [...traderActivity].sort(
      (a, b) => b.tradesExecuted - a.tradesExecuted,
    );
    return sorted.map((t, idx) => ({
      rank: idx + 1,
      name: t.name,
      desk: t.desk,
      notifications: t.notificationsReceived,
      pricesRequested: t.pricesRequested,
      tradesExecuted: t.tradesExecuted,
      avgResponseTime: t.avgResponseTimeSec,
      totalNotional: t.totalNotionalUsd,
    }));
  }, []);

  const tableColumns = useMemo(
    () => [
      {
        key: 'rank',
        label: '#',
        render: (value: number) => (
          <span
            className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
              value <= 3
                ? 'bg-yellow-500/20 text-yellow-400'
                : 'bg-gray-700 text-gray-400'
            }`}
          >
            {value}
          </span>
        ),
      },
      { key: 'name', label: 'Trader' },
      { key: 'desk', label: 'Desk' },
      {
        key: 'notifications',
        label: 'Notifications',
        align: 'right' as const,
        render: (value: number) => Intl.NumberFormat('en-US').format(value),
      },
      {
        key: 'pricesRequested',
        label: 'Prices Req.',
        align: 'right' as const,
        render: (value: number) => Intl.NumberFormat('en-US').format(value),
      },
      {
        key: 'tradesExecuted',
        label: 'Trades',
        align: 'right' as const,
        render: (value: number) => (
          <span className="font-semibold text-green-400">{value}</span>
        ),
      },
      {
        key: 'avgResponseTime',
        label: 'Avg Resp. Time',
        align: 'right' as const,
        render: (value: number) => `${value.toFixed(1)}s`,
      },
      {
        key: 'totalNotional',
        label: 'Total Notional',
        align: 'right' as const,
        render: (value: number) => formatNotional(value),
      },
    ],
    [],
  );

  // ── Render ──────────────────────────────────────────────────

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-white mb-4">User Activity Report</h3>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard
          title="Total Active Traders"
          value={kpis.totalActiveTraders}
          icon={<Users className="h-5 w-5 text-purple-400" />}
        />
        <KPICard
          title="Avg Actions Per User/Day"
          value={kpis.avgActionsPerUserDay.toFixed(1)}
          icon={<Activity className="h-5 w-5 text-cyan-400" />}
        />
        <KPICard
          title="Avg Session Duration"
          value={kpis.avgSessionMinutes}
          suffix=" min"
          icon={<Timer className="h-5 w-5 text-green-400" />}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActiveUsersLine data={activeUsersData} />
        <HourlyActivityChart data={hourlyData} />
        <FeatureUsageChart data={featureUsageData} />
        <ResponseTimeByTrader data={responseTimeData} />
      </div>

      {/* Table Section */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Most Active Traders</h3>
        <Card className="bg-dark-card border-dark-border ring-0 overflow-x-auto">
          <DataTable columns={tableColumns} data={leaderboardData} maxRows={20} />
        </Card>
      </div>
    </div>
  );
}
