import { LineChart, Card, Title } from '@tremor/react';

interface ExecutionTrendLineProps {
  data: { date: string; executions: number; accepted: number; rejected: number }[];
}

const valueFormatter = (value: number): string => {
  return Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
};

export default function ExecutionTrendLine({ data }: ExecutionTrendLineProps) {
  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Execution Over Time</Title>
      <LineChart
        className="h-64"
        data={data}
        index="date"
        categories={['executions', 'accepted', 'rejected']}
        colors={['blue', 'green', 'red']}
        valueFormatter={valueFormatter}
        curveType="monotone"
        showAnimation={true}
        showLegend={true}
        showGridLines={false}
      />
    </Card>
  );
}
