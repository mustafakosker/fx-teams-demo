import { useMemo, type ReactNode } from 'react';
import { format } from 'date-fns';
import { Card, Title, Metric, Text } from '@tremor/react';

import ExecutionTrendLine from '../components/charts/ExecutionTrendLine';
import StatusBreakdownStacked from '../components/charts/StatusBreakdownStacked';
import CurrencyPairVolume from '../components/charts/CurrencyPairVolume';
import DataTable from '../components/tables/DataTable';

import { dailyMetrics, executionRecords } from '../data/mockData';

// ─── Helpers ────────────────────────────────────────────────────

function formatCompact(value: number): string {
  return Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

function statusBadge(status: string): ReactNode {
  const colorMap: Record<string, string> = {
    accepted: 'bg-green-500/20 text-green-400',
    rejected: 'bg-red-500/20 text-red-400',
    expired: 'bg-gray-500/20 text-gray-400',
  };
  const cls = colorMap[status] ?? 'bg-gray-500/20 text-gray-400';
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${cls}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

function directionBadge(direction: string): ReactNode {
  const isBuy = direction === 'Buy';
  return (
    <span className={`font-medium ${isBuy ? 'text-green-400' : 'text-red-400'}`}>
      {direction}
    </span>
  );
}

// ─── Component ──────────────────────────────────────────────────

export default function ExecutionReport() {
  // ── Chart data: execution trend line ────────────────────────

  const executionTrendData = useMemo(
    () =>
      dailyMetrics.map((d) => ({
        date: format(new Date(d.date), 'MMM dd'),
        executions: d.tradesExecuted,
        accepted: d.tradesAccepted,
        rejected: d.tradesRejected,
      })),
    [],
  );

  // ── Chart data: status breakdown stacked ────────────────────

  const statusBreakdownData = useMemo(
    () =>
      dailyMetrics.map((d) => ({
        date: format(new Date(d.date), 'MMM dd'),
        accepted: d.tradesAccepted,
        rejected: d.tradesRejected,
        expired: d.tradesExpired,
      })),
    [],
  );

  // ── Chart data: currency pair volume ────────────────────────

  const currencyPairData = useMemo(() => {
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

  // ── Spread analysis ─────────────────────────────────────────

  const spreadAnalysis = useMemo(() => {
    const acceptedRecords = executionRecords.filter((r) => r.status === 'accepted');
    if (acceptedRecords.length === 0) return { avgSpread: 0, count: 0 };

    const totalSpread = acceptedRecords.reduce((sum, r) => {
      const executionRate = (r.nearLegRate + r.farLegRate) / 2;
      return sum + Math.abs(executionRate - r.midMarketRate);
    }, 0);

    return {
      avgSpread: totalSpread / acceptedRecords.length,
      count: acceptedRecords.length,
    };
  }, []);

  // ── Table data: last 50 records sorted by timestamp desc ────

  const tableData = useMemo(() => {
    const sorted = [...executionRecords].sort(
      (a, b) => b.timestamp.localeCompare(a.timestamp),
    );
    return sorted.slice(0, 50).map((rec) => ({
      timestamp: format(new Date(rec.timestamp), 'MMM dd HH:mm:ss'),
      currencyPair: rec.currencyPair,
      client: rec.clientName,
      direction: rec.direction,
      nearLeg: rec.nearLegTenor,
      farLeg: rec.farLegTenor,
      notional: rec.notional,
      rate: rec.nearLegRate,
      status: rec.status,
      responseTime: rec.responseTimeSec,
    }));
  }, []);

  const tableColumns = useMemo(
    () => [
      { key: 'timestamp', label: 'Timestamp' },
      { key: 'currencyPair', label: 'Pair' },
      { key: 'client', label: 'Client' },
      {
        key: 'direction',
        label: 'Side',
        render: (value: string) => directionBadge(value),
      },
      { key: 'nearLeg', label: 'Near Leg' },
      { key: 'farLeg', label: 'Far Leg' },
      {
        key: 'notional',
        label: 'Notional',
        align: 'right' as const,
        render: (value: number) => formatCompact(value),
      },
      {
        key: 'rate',
        label: 'Rate',
        align: 'right' as const,
        render: (value: number) => value.toFixed(5),
      },
      {
        key: 'status',
        label: 'Status',
        align: 'center' as const,
        render: (value: string) => statusBadge(value),
      },
      {
        key: 'responseTime',
        label: 'Resp. Time',
        align: 'right' as const,
        render: (value: number) => `${value.toFixed(1)}s`,
      },
    ],
    [],
  );

  // ── Render ──────────────────────────────────────────────────

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-white mb-4">Execution Report</h3>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ExecutionTrendLine data={executionTrendData} />
        <StatusBreakdownStacked data={statusBreakdownData} />
        <CurrencyPairVolume data={currencyPairData} />

        {/* Spread Analysis Card */}
        <Card className="bg-dark-card border-dark-border ring-0">
          <Title className="text-dark-text mb-4">Spread Analysis</Title>
          <div className="flex flex-col items-center justify-center h-56">
            <Text className="text-dark-text-secondary mb-2">
              Avg Execution vs Mid-Market Spread
            </Text>
            <Metric className="text-white">
              {(spreadAnalysis.avgSpread * 10000).toFixed(2)} pips
            </Metric>
            <Text className="text-dark-text-secondary mt-3">
              Based on {Intl.NumberFormat('en-US').format(spreadAnalysis.count)} accepted trades
            </Text>
            <div className="mt-4 grid grid-cols-2 gap-8 text-center">
              <div>
                <p className="text-xs text-dark-text-secondary">Avg Rate Spread</p>
                <p className="text-lg font-semibold text-cyan-400">
                  {spreadAnalysis.avgSpread.toFixed(6)}
                </p>
              </div>
              <div>
                <p className="text-xs text-dark-text-secondary">Spread in BPS</p>
                <p className="text-lg font-semibold text-cyan-400">
                  {(spreadAnalysis.avgSpread * 10000).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Table Section */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Recent Executions</h3>
        <Card className="bg-dark-card border-dark-border ring-0 overflow-x-auto">
          <DataTable columns={tableColumns} data={tableData} maxRows={50} />
        </Card>
      </div>
    </div>
  );
}
