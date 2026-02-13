import { BarChart, Card, Title } from '@tremor/react';

interface HourlyActivityChartProps {
  data: { hour: string; actions: number }[];
}

const valueFormatter = (value: number): string => {
  return Intl.NumberFormat('en-US').format(value);
};

export default function HourlyActivityChart({ data }: HourlyActivityChartProps) {
  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Activity by Time of Day</Title>
      <BarChart
        className="h-64"
        data={data}
        index="hour"
        categories={['actions']}
        colors={['cyan']}
        valueFormatter={valueFormatter}
        showAnimation={true}
        showLegend={false}
        showGridLines={false}
      />
    </Card>
  );
}
