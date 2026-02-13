import { BarChart, Card, Title } from '@tremor/react';

interface StatusBreakdownStackedProps {
  data: { date: string; accepted: number; rejected: number; expired: number }[];
}

const valueFormatter = (value: number): string => {
  return Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
};

export default function StatusBreakdownStacked({ data }: StatusBreakdownStackedProps) {
  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Execution Status Breakdown</Title>
      <BarChart
        className="h-64"
        data={data}
        index="date"
        categories={['accepted', 'rejected', 'expired']}
        colors={['green', 'red', 'gray']}
        valueFormatter={valueFormatter}
        stack={true}
        showAnimation={true}
        showLegend={true}
        showGridLines={false}
      />
    </Card>
  );
}
