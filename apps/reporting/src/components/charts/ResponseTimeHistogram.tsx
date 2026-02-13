import { BarChart, Card, Title } from '@tremor/react';

interface ResponseTimeHistogramProps {
  data: { bucket: string; count: number }[];
}

const valueFormatter = (value: number): string => {
  return Intl.NumberFormat('en-US').format(value);
};

export default function ResponseTimeHistogram({ data }: ResponseTimeHistogramProps) {
  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Response Time Distribution</Title>
      <BarChart
        className="h-64"
        data={data}
        index="bucket"
        categories={['count']}
        colors={['blue']}
        valueFormatter={valueFormatter}
        showAnimation={true}
        showLegend={false}
        showGridLines={false}
      />
    </Card>
  );
}
