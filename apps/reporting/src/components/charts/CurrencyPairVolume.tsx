import { BarChart, Card, Title } from '@tremor/react';

interface CurrencyPairVolumeProps {
  data: { pair: string; volume: number; count: number }[];
}

const valueFormatter = (value: number): string => {
  return Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
};

export default function CurrencyPairVolume({ data }: CurrencyPairVolumeProps) {
  return (
    <Card className="bg-dark-card border-dark-border ring-0">
      <Title className="text-dark-text mb-4">Currency Pair Volume (USD)</Title>
      <BarChart
        className="h-64"
        data={data}
        index="pair"
        categories={['volume']}
        colors={['cyan']}
        valueFormatter={valueFormatter}
        layout="vertical"
        showAnimation={true}
        showGridLines={false}
      />
    </Card>
  );
}
