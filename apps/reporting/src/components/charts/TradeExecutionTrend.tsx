import { AreaChart, Card, Title } from '@tremor/react';

interface TradeExecutionTrendProps {
  data: { date: string; accepted: number; rejected: number; expired: number }[];
}

const valueFormatter = (value: number): string => {
  return Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
};

export default function TradeExecutionTrend({ data }: TradeExecutionTrendProps) {
  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Trade Execution Trend</Title>
      <AreaChart
        className="h-64"
        data={data}
        index="date"
        categories={['accepted', 'rejected', 'expired']}
        colors={['green', 'red', 'gray']}
        valueFormatter={valueFormatter}
        curveType="monotone"
        showAnimation={true}
        showLegend={true}
        showGridLines={false}
        customTooltip={undefined}
      />
    </Card>
  );
}
