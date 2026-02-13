import { BarChart, Card, Title } from '@tremor/react';

interface FeedbackDistributionProps {
  data: { score: string; count: number }[];
}

const valueFormatter = (value: number): string => {
  return Intl.NumberFormat('en-US').format(value);
};

export default function FeedbackDistribution({ data }: FeedbackDistributionProps) {
  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Feedback Score Distribution</Title>
      <BarChart
        className="h-64"
        data={data}
        index="score"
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
