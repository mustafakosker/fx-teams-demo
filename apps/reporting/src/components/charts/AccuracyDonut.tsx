import { DonutChart, Card, Title, Legend } from '@tremor/react';
import { useMemo } from 'react';

interface AccuracyDonutProps {
  data: { outcome: string; count: number }[];
}

const outcomeColorMap: Record<string, string> = {
  accepted: 'green',
  rejected: 'red',
  ignored: 'gray',
};

const valueFormatter = (value: number): string => {
  return Intl.NumberFormat('en-US').format(value);
};

export default function AccuracyDonut({ data }: AccuracyDonutProps) {
  const colors = useMemo(
    () => data.map((item) => outcomeColorMap[item.outcome.toLowerCase()] ?? 'blue'),
    [data],
  );

  const total = useMemo(() => data.reduce((sum, item) => sum + item.count, 0), [data]);

  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Recommendation Accuracy</Title>
      <DonutChart
        className="h-64"
        data={data}
        category="count"
        index="outcome"
        colors={colors}
        valueFormatter={valueFormatter}
        showAnimation={true}
        label={Intl.NumberFormat('en-US').format(total)}
      />
      <Legend
        className="mt-4 justify-center"
        categories={data.map((item) => item.outcome)}
        colors={colors}
      />
    </Card>
  );
}
