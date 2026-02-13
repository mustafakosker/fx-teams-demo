import { useState, useMemo, useCallback } from 'react';
import type { FilterState, DateRange } from '../types';
import type { CurrencyPair } from '@eliza/shared';
import { subDays } from 'date-fns';

const defaultFilters: FilterState = {
  dateRange: {
    from: subDays(new Date(), 90),
    to: new Date(),
  },
  currencyPairs: [],
  clients: [],
};

export function useFilters() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const setDateRange = useCallback((range: DateRange) => {
    setFilters((prev) => ({ ...prev, dateRange: range }));
  }, []);

  const setCurrencyPairs = useCallback((pairs: CurrencyPair[]) => {
    setFilters((prev) => ({ ...prev, currencyPairs: pairs }));
  }, []);

  const setClients = useCallback((clients: string[]) => {
    setFilters((prev) => ({ ...prev, clients }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      dateRange: {
        from: subDays(new Date(), 90),
        to: new Date(),
      },
      currencyPairs: [],
      clients: [],
    });
  }, []);

  return useMemo(
    () => ({
      filters,
      setDateRange,
      setCurrencyPairs,
      setClients,
      resetFilters,
    }),
    [filters, setDateRange, setCurrencyPairs, setClients, resetFilters],
  );
}
