import { BarChart, Card, Title } from '@tremor/react';

interface FeatureUsageChartProps {
  data: { feature: string; count: number }[];
}

const valueFormatter = (value: number): string => {
  return Intl.NumberFormat('en-US').format(value);
};

export default function FeatureUsageChart({ data }: FeatureUsageChartProps) {
  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Feature Usage</Title>
      <BarChart
        className="h-64"
        data={data}
        index="feature"
        categories={['count']}
        colors={['blue']}
        valueFormatter={valueFormatter}
        layout="vertical"
        showAnimation={true}
        showLegend={false}
        showGridLines={false}
      />
    </Card>
  );
}
