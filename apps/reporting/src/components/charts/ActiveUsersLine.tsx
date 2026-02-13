import { LineChart, Card, Title } from '@tremor/react';

interface ActiveUsersLineProps {
  data: { date: string; users: number }[];
}

const valueFormatter = (value: number): string => {
  return Intl.NumberFormat('en-US').format(value);
};

export default function ActiveUsersLine({ data }: ActiveUsersLineProps) {
  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Active Users Over Time</Title>
      <LineChart
        className="h-64"
        data={data}
        index="date"
        categories={['users']}
        colors={['purple']}
        valueFormatter={valueFormatter}
        curveType="monotone"
        showAnimation={true}
        showLegend={false}
        showGridLines={false}
      />
    </Card>
  );
}
