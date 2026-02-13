import { DonutChart, Card, Title, Legend } from '@tremor/react';
import { useMemo } from 'react';

interface ExecutionStatusDonutProps {
  data: { status: string; count: number }[];
}

const statusColorMap: Record<string, string> = {
  accepted: 'green',
  rejected: 'red',
  expired: 'gray',
  pending: 'yellow',
};

const valueFormatter = (value: number): string => {
  return Intl.NumberFormat('en-US').format(value);
};

export default function ExecutionStatusDonut({ data }: ExecutionStatusDonutProps) {
  const colors = useMemo(
    () => data.map((item) => statusColorMap[item.status.toLowerCase()] ?? 'blue'),
    [data],
  );

  const total = useMemo(() => data.reduce((sum, item) => sum + item.count, 0), [data]);

  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Execution by Status</Title>
      <DonutChart
        className="h-64"
        data={data}
        category="count"
        index="status"
        colors={colors}
        valueFormatter={valueFormatter}
        showAnimation={true}
        label={Intl.NumberFormat('en-US').format(total)}
      />
      <Legend
        className="mt-4 justify-center"
        categories={data.map((item) => item.status)}
        colors={colors}
      />
    </Card>
  );
}
