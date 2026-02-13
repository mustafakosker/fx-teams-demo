import type { ReactNode } from 'react';
import { Card } from '@tremor/react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: ReactNode;
  prefix?: string;
  suffix?: string;
}

export default function KPICard({
  title,
  value,
  change,
  icon,
  prefix,
  suffix,
}: KPICardProps) {
  const formattedValue = `${prefix ?? ''}${value}${suffix ?? ''}`;
  const isPositive = change !== undefined && change >= 0;

  return (
    <Card className="!bg-dark-card !border-dark-border !ring-0 !p-4">
      {icon && (
        <div className="bg-gray-800 rounded-lg p-2 w-fit mb-3">{icon}</div>
      )}

      <p className="text-sm text-dark-text-secondary">{title}</p>

      <p className="text-2xl font-bold text-white mt-1">{formattedValue}</p>

      {change !== undefined && (
        <div
          className={`flex items-center gap-1 mt-2 text-xs font-medium ${
            isPositive ? 'text-fx-buy' : 'text-fx-sell'
          }`}
        >
          {isPositive ? (
            <TrendingUp className="h-3.5 w-3.5" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5" />
          )}
          <span>
            {isPositive ? '+' : ''}
            {change.toFixed(1)}%
          </span>
        </div>
      )}
    </Card>
  );
}
