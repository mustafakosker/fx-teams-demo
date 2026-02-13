import { AreaChart, Card, Title } from '@tremor/react';

interface NotificationVolumeProps {
  data: { date: string; notifications: number }[];
}

const valueFormatter = (value: number): string => {
  return Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
};

export default function NotificationVolume({ data }: NotificationVolumeProps) {
  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Notification Volume</Title>
      <AreaChart
        className="h-64"
        data={data}
        index="date"
        categories={['notifications']}
        colors={['blue']}
        valueFormatter={valueFormatter}
        curveType="monotone"
        showAnimation={true}
        showLegend={false}
        showGridLines={false}
      />
    </Card>
  );
}
