import { useMemo, type ReactNode } from 'react';
import { format } from 'date-fns';
import { Card, Title } from '@tremor/react';
import { Bell, MousePointerClick, Clock, CheckCircle } from 'lucide-react';

import KPICard from '../components/cards/KPICard';
import NotificationVolume from '../components/charts/NotificationVolume';
import ResponseTimeHistogram from '../components/charts/ResponseTimeHistogram';
import DeliveryStatusPie from '../components/charts/DeliveryStatusPie';
import DataTable from '../components/tables/DataTable';

import { dailyMetrics, notificationRecords } from '../data/mockData';

// ─── Helpers ────────────────────────────────────────────────────

function formatCompact(value: number): string {
  return Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

function deliveryBadge(status: string): ReactNode {
  const colorMap: Record<string, string> = {
    delivered: 'bg-green-500/20 text-green-400',
    clicked: 'bg-blue-500/20 text-blue-400',
    dismissed: 'bg-yellow-500/20 text-yellow-400',
    expired: 'bg-red-500/20 text-red-400',
  };
  const cls = colorMap[status] ?? 'bg-gray-500/20 text-gray-400';
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${cls}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

function actionBadge(action: string): ReactNode {
  const colorMap: Record<string, string> = {
    viewed: 'text-blue-400',
    priced: 'text-cyan-400',
    accepted: 'text-green-400',
    rejected: 'text-red-400',
    ignored: 'text-gray-400',
  };
  const cls = colorMap[action] ?? 'text-gray-400';
  return (
    <span className={`text-xs font-medium ${cls}`}>
      {action.charAt(0).toUpperCase() + action.slice(1)}
    </span>
  );
}

// ─── Component ──────────────────────────────────────────────────

export default function NotificationReport() {
  // ── KPI computations ────────────────────────────────────────

  const kpis = useMemo(() => {
    const total = notificationRecords.length;
    const clicked = notificationRecords.filter((n) => n.deliveryStatus === 'clicked').length;
    const expired = notificationRecords.filter((n) => n.deliveryStatus === 'expired').length;
    const withResponse = notificationRecords.filter((n) => n.responseTimeSec > 0);
    const avgResponseTime =
      withResponse.length > 0
        ? withResponse.reduce((s, n) => s + n.responseTimeSec, 0) / withResponse.length
        : 0;
    const deliveryRate = total > 0 ? ((total - expired) / total) * 100 : 0;
    const clickRate = total > 0 ? (clicked / total) * 100 : 0;

    return {
      total,
      clickRate,
      avgResponseTime,
      deliveryRate,
    };
  }, []);

  // ── Chart data: notification volume ─────────────────────────

  const notificationVolumeData = useMemo(
    () =>
      dailyMetrics.map((d) => ({
        date: format(new Date(d.date), 'MMM dd'),
        notifications: d.notificationsSent,
      })),
    [],
  );

  // ── Chart data: response time histogram ─────────────────────

  const responseTimeHistogramData = useMemo(() => {
    const buckets: Record<string, number> = {
      '0-10s': 0,
      '10-20s': 0,
      '20-30s': 0,
      '30-60s': 0,
      '60-120s': 0,
      '120s+': 0,
    };

    for (const rec of notificationRecords) {
      if (rec.responseTimeSec <= 0) continue;
      const t = rec.responseTimeSec;
      if (t <= 10) buckets['0-10s']++;
      else if (t <= 20) buckets['10-20s']++;
      else if (t <= 30) buckets['20-30s']++;
      else if (t <= 60) buckets['30-60s']++;
      else if (t <= 120) buckets['60-120s']++;
      else buckets['120s+']++;
    }

    return Object.entries(buckets).map(([bucket, count]) => ({ bucket, count }));
  }, []);

  // ── Chart data: delivery status pie ─────────────────────────

  const deliveryStatusData = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const rec of notificationRecords) {
      counts[rec.deliveryStatus] = (counts[rec.deliveryStatus] ?? 0) + 1;
    }
    return Object.entries(counts).map(([status, count]) => ({ status, count }));
  }, []);

  // ── Chart data: channel breakdown ───────────────────────────

  const channelBreakdownData = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const rec of notificationRecords) {
      counts[rec.channel] = (counts[rec.channel] ?? 0) + 1;
    }

    const total = notificationRecords.length;
    const labelMap: Record<string, string> = {
      teams_toast: 'Teams Toast',
      teams_activity: 'Teams Activity',
      email_digest: 'Email Digest',
      mobile_push: 'Mobile Push',
    };

    return Object.entries(counts)
      .map(([channel, count]) => ({
        name: labelMap[channel] ?? channel,
        value: Math.round((count / total) * 100),
      }))
      .sort((a, b) => b.value - a.value);
  }, []);

  // ── Table data ──────────────────────────────────────────────

  const tableData = useMemo(() => {
    const sorted = [...notificationRecords].sort(
      (a, b) => b.timestamp.localeCompare(a.timestamp),
    );
    return sorted.slice(0, 50).map((rec) => ({
      timestamp: format(new Date(rec.timestamp), 'MMM dd HH:mm:ss'),
      client: rec.clientName,
      currencyPair: rec.currencyPair,
      notional: rec.notional,
      deliveryStatus: rec.deliveryStatus,
      traderAction: rec.traderAction,
      responseTime: rec.responseTimeSec,
    }));
  }, []);

  const tableColumns = useMemo(
    () => [
      { key: 'timestamp', label: 'Timestamp' },
      { key: 'client', label: 'Client' },
      { key: 'currencyPair', label: 'Currency Pair' },
      {
        key: 'notional',
        label: 'Notional',
        align: 'right' as const,
        render: (value: number) => formatCompact(value),
      },
      {
        key: 'deliveryStatus',
        label: 'Delivery Status',
        align: 'center' as const,
        render: (value: string) => deliveryBadge(value),
      },
      {
        key: 'traderAction',
        label: 'Trader Action',
        align: 'center' as const,
        render: (value: string) => actionBadge(value),
      },
      {
        key: 'responseTime',
        label: 'Resp. Time',
        align: 'right' as const,
        render: (value: number) => (value > 0 ? `${value.toFixed(1)}s` : '—'),
      },
    ],
    [],
  );

  // ── Render ──────────────────────────────────────────────────

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-white mb-4">Notification Report</h3>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard
          title="Total Notifications"
          value={Intl.NumberFormat('en-US').format(kpis.total)}
          icon={<Bell className="h-5 w-5 text-blue-400" />}
        />
        <KPICard
          title="Click-through Rate"
          value={kpis.clickRate.toFixed(1)}
          suffix="%"
          icon={<MousePointerClick className="h-5 w-5 text-cyan-400" />}
        />
        <KPICard
          title="Avg Response Time"
          value={kpis.avgResponseTime.toFixed(1)}
          suffix="s"
          icon={<Clock className="h-5 w-5 text-yellow-400" />}
        />
        <KPICard
          title="Delivery Rate"
          value={kpis.deliveryRate.toFixed(1)}
          suffix="%"
          icon={<CheckCircle className="h-5 w-5 text-green-400" />}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NotificationVolume data={notificationVolumeData} />
        <ResponseTimeHistogram data={responseTimeHistogramData} />
        <DeliveryStatusPie data={deliveryStatusData} />

        {/* Channel Breakdown Card */}
        <Card className="bg-dark-card border-dark-border ring-0">
          <Title className="text-dark-text mb-4">Channel Breakdown</Title>
          <div className="space-y-4">
            {channelBreakdownData.map((ch) => (
              <div key={ch.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-dark-text">{ch.name}</span>
                  <span className="text-sm font-medium text-dark-text-secondary">{ch.value}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all"
                    style={{ width: `${ch.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Table Section */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Alert History</h3>
        <Card className="bg-dark-card border-dark-border ring-0 overflow-x-auto">
          <DataTable columns={tableColumns} data={tableData} maxRows={50} />
        </Card>
      </div>
    </div>
  );
}
