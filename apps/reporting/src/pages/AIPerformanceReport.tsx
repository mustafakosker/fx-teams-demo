import { useMemo, type ReactNode } from 'react';
import { format, startOfWeek } from 'date-fns';
import { Card, Title } from '@tremor/react';
import { Brain, Star, BarChart3 } from 'lucide-react';

import KPICard from '../components/cards/KPICard';
import AccuracyDonut from '../components/charts/AccuracyDonut';
import AccuracyTrendLine from '../components/charts/AccuracyTrendLine';
import FeedbackDistribution from '../components/charts/FeedbackDistribution';
import DataTable from '../components/tables/DataTable';

import { aiRecommendations } from '../data/mockData';

// ─── Helpers ────────────────────────────────────────────────────

function outcomeBadge(outcome: string): ReactNode {
  const colorMap: Record<string, string> = {
    accepted: 'bg-green-500/20 text-green-400',
    rejected: 'bg-red-500/20 text-red-400',
    ignored: 'bg-gray-500/20 text-gray-400',
  };
  const cls = colorMap[outcome] ?? 'bg-gray-500/20 text-gray-400';
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${cls}`}>
      {outcome.charAt(0).toUpperCase() + outcome.slice(1)}
    </span>
  );
}

function renderStars(score: number | null): ReactNode {
  if (score === null) {
    return <span className="text-gray-600">--</span>;
  }
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i <= score ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'
          }`}
        />
      ))}
    </div>
  );
}

// ─── Component ──────────────────────────────────────────────────

export default function AIPerformanceReport() {
  // ── KPI computations ────────────────────────────────────────

  const kpis = useMemo(() => {
    const total = aiRecommendations.length;
    const accepted = aiRecommendations.filter((r) => r.outcome === 'accepted').length;
    const accuracy = total > 0 ? (accepted / total) * 100 : 0;

    const withFeedback = aiRecommendations.filter((r) => r.feedbackScore !== null);
    const avgFeedback =
      withFeedback.length > 0
        ? withFeedback.reduce((s, r) => s + (r.feedbackScore ?? 0), 0) / withFeedback.length
        : 0;

    return { accuracy, avgFeedback, total };
  }, []);

  // ── Chart data: accuracy donut ──────────────────────────────

  const accuracyDonutData = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const rec of aiRecommendations) {
      counts[rec.outcome] = (counts[rec.outcome] ?? 0) + 1;
    }
    return Object.entries(counts).map(([outcome, count]) => ({ outcome, count }));
  }, []);

  // ── Chart data: accuracy trend line (weekly) ────────────────

  const accuracyTrendData = useMemo(() => {
    const weekBuckets = new Map<string, { accepted: number; total: number }>();

    for (const rec of aiRecommendations) {
      const week = format(startOfWeek(new Date(rec.timestamp), { weekStartsOn: 1 }), 'MMM dd');
      const bucket = weekBuckets.get(week) ?? { accepted: 0, total: 0 };
      bucket.total += 1;
      if (rec.outcome === 'accepted') bucket.accepted += 1;
      weekBuckets.set(week, bucket);
    }

    return Array.from(weekBuckets.entries())
      .map(([date, bucket]) => ({
        date,
        accuracy: bucket.total > 0 ? Math.round((bucket.accepted / bucket.total) * 1000) / 10 : 0,
      }));
  }, []);

  // ── Chart data: feedback distribution ───────────────────────

  const feedbackDistData = useMemo(() => {
    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const rec of aiRecommendations) {
      if (rec.feedbackScore !== null) {
        counts[rec.feedbackScore] = (counts[rec.feedbackScore] ?? 0) + 1;
      }
    }
    return Object.entries(counts).map(([score, count]) => ({
      score: `${score} Star${Number(score) > 1 ? 's' : ''}`,
      count,
    }));
  }, []);

  // ── Chart data: breakdown by currency pair ──────────────────

  const pairBreakdownData = useMemo(() => {
    const agg = new Map<string, { accepted: number; total: number }>();
    for (const rec of aiRecommendations) {
      const existing = agg.get(rec.currencyPair) ?? { accepted: 0, total: 0 };
      existing.total += 1;
      if (rec.outcome === 'accepted') existing.accepted += 1;
      agg.set(rec.currencyPair, existing);
    }
    return Array.from(agg.entries())
      .map(([pair, val]) => ({
        pair,
        total: val.total,
        accepted: val.accepted,
        accuracy: val.total > 0 ? Math.round((val.accepted / val.total) * 1000) / 10 : 0,
      }))
      .sort((a, b) => b.total - a.total);
  }, []);

  // ── Table data ──────────────────────────────────────────────

  const tableData = useMemo(() => {
    const sorted = [...aiRecommendations].sort(
      (a, b) => b.timestamp.localeCompare(a.timestamp),
    );
    return sorted.slice(0, 50).map((rec) => ({
      timestamp: format(new Date(rec.timestamp), 'MMM dd HH:mm:ss'),
      currencyPair: rec.currencyPair,
      client: rec.clientName,
      recommendedAction: rec.recommendedAction.charAt(0).toUpperCase() + rec.recommendedAction.slice(1),
      confidence: rec.confidence,
      outcome: rec.outcome,
      feedbackScore: rec.feedbackScore,
    }));
  }, []);

  const tableColumns = useMemo(
    () => [
      { key: 'timestamp', label: 'Timestamp' },
      { key: 'currencyPair', label: 'Currency Pair' },
      { key: 'client', label: 'Client' },
      { key: 'recommendedAction', label: 'Recommendation' },
      {
        key: 'confidence',
        label: 'Confidence',
        align: 'right' as const,
        render: (value: number) => `${(value * 100).toFixed(0)}%`,
      },
      {
        key: 'outcome',
        label: 'Outcome',
        align: 'center' as const,
        render: (value: string) => outcomeBadge(value),
      },
      {
        key: 'feedbackScore',
        label: 'Feedback',
        align: 'center' as const,
        render: (value: number | null) => renderStars(value),
      },
    ],
    [],
  );

  // ── Render ──────────────────────────────────────────────────

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-white mb-4">AI Performance Report</h3>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KPICard
          title="Overall Accuracy"
          value={kpis.accuracy.toFixed(1)}
          suffix="%"
          icon={<Brain className="h-5 w-5 text-purple-400" />}
        />
        <KPICard
          title="Avg Feedback Score"
          value={kpis.avgFeedback.toFixed(2)}
          suffix=" / 5"
          icon={<Star className="h-5 w-5 text-yellow-400" />}
        />
        <KPICard
          title="Total Recommendations"
          value={Intl.NumberFormat('en-US').format(kpis.total)}
          icon={<BarChart3 className="h-5 w-5 text-cyan-400" />}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AccuracyDonut data={accuracyDonutData} />
        <AccuracyTrendLine data={accuracyTrendData} />
        <FeedbackDistribution data={feedbackDistData} />

        {/* Currency Pair Breakdown Card */}
        <Card className="bg-dark-card border-dark-border ring-0">
          <Title className="text-dark-text mb-4">Recommendations by Currency Pair</Title>
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {pairBreakdownData.map((item) => (
              <div key={item.pair}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-dark-text">{item.pair}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-dark-text-secondary">
                      {item.accepted}/{item.total}
                    </span>
                    <span className="text-xs font-medium text-green-400">
                      {item.accuracy}%
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-purple-500 h-2 rounded-full transition-all"
                    style={{ width: `${(item.total / pairBreakdownData[0].total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Table Section */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Recent AI Recommendations</h3>
        <Card className="bg-dark-card border-dark-border ring-0 overflow-x-auto">
          <DataTable columns={tableColumns} data={tableData} maxRows={50} />
        </Card>
      </div>
    </div>
  );
}
