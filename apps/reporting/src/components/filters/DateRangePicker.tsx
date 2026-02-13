import { Calendar } from 'lucide-react';
import { format } from 'date-fns';
import type { DateRange } from '../../types';

interface DateRangePickerProps {
  dateRange: DateRange;
}

export default function DateRangePicker({ dateRange }: DateRangePickerProps) {
  return (
    <div className="flex items-center gap-2 bg-dark-card border border-dark-border rounded-lg px-3 py-2 text-sm">
      <Calendar className="h-4 w-4 text-dark-text-muted shrink-0" />
      <span className="text-dark-text-secondary">
        {format(dateRange.from, 'MMM d, yyyy')}
      </span>
      <span className="text-dark-text-muted">&ndash;</span>
      <span className="text-dark-text-secondary">
        {format(dateRange.to, 'MMM d, yyyy')}
      </span>
    </div>
  );
}
