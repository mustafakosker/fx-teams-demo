import { DonutChart, Card, Title, Legend } from '@tremor/react';
import { useMemo } from 'react';

interface DeliveryStatusPieProps {
  data: { status: string; count: number }[];
}

const statusColorMap: Record<string, string> = {
  delivered: 'green',
  clicked: 'blue',
  dismissed: 'yellow',
  expired: 'red',
};

const valueFormatter = (value: number): string => {
  return Intl.NumberFormat('en-US').format(value);
};

export default function DeliveryStatusPie({ data }: DeliveryStatusPieProps) {
  const colors = useMemo(
    () => data.map((item) => statusColorMap[item.status.toLowerCase()] ?? 'gray'),
    [data],
  );

  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Delivery Status</Title>
      <DonutChart
        className="h-64"
        data={data}
        category="count"
        index="status"
        colors={colors}
        valueFormatter={valueFormatter}
        showAnimation={true}
      />
      <Legend
        className="mt-4 justify-center"
        categories={data.map((item) => item.status)}
        colors={colors}
      />
    </Card>
  );
}
