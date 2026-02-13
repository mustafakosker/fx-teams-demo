import { BarChart, Card, Title } from '@tremor/react';

interface ResponseTimeByTraderProps {
  data: { trader: string; avgTime: number }[];
}

const valueFormatter = (value: number): string => {
  return `${value.toFixed(1)}s`;
};

export default function ResponseTimeByTrader({ data }: ResponseTimeByTraderProps) {
  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Avg Response Time by Trader</Title>
      <BarChart
        className="h-64"
        data={data}
        index="trader"
        categories={['avgTime']}
        colors={['amber']}
        valueFormatter={valueFormatter}
        layout="vertical"
        showAnimation={true}
        showLegend={false}
        showGridLines={false}
      />
    </Card>
  );
}
