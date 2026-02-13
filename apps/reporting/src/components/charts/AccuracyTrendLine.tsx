import { LineChart, Card, Title } from '@tremor/react';

interface AccuracyTrendLineProps {
  data: { date: string; accuracy: number }[];
}

const valueFormatter = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

export default function AccuracyTrendLine({ data }: AccuracyTrendLineProps) {
  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Accuracy Trend</Title>
      <LineChart
        className="h-64"
        data={data}
        index="date"
        categories={['accuracy']}
        colors={['green']}
        valueFormatter={valueFormatter}
        curveType="monotone"
        showAnimation={true}
        showLegend={false}
        showGridLines={false}
        minValue={0}
        maxValue={100}
      />
    </Card>
  );
}
