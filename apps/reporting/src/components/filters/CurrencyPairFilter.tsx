import { CURRENCY_PAIRS } from '@eliza/shared';
import type { CurrencyPair } from '@eliza/shared';

interface CurrencyPairFilterProps {
  selected: CurrencyPair[];
  onChange: (pairs: CurrencyPair[]) => void;
}

export default function CurrencyPairFilter({
  selected,
  onChange,
}: CurrencyPairFilterProps) {
  const allSelected = selected.length === 0;

  const handleToggleAll = () => {
    onChange([]);
  };

  const handleToggle = (pair: CurrencyPair) => {
    if (selected.includes(pair)) {
      onChange(selected.filter((p) => p !== pair));
    } else {
      onChange([...selected, pair]);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        onClick={handleToggleAll}
        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
          allSelected
            ? 'bg-fx-accent text-white'
            : 'bg-gray-800 text-dark-text-secondary hover:bg-gray-700'
        }`}
      >
        All
      </button>

      {CURRENCY_PAIRS.map((pair) => {
        const isSelected = selected.includes(pair);
        return (
          <button
            key={pair}
            onClick={() => handleToggle(pair)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              isSelected
                ? 'bg-fx-accent text-white'
                : 'bg-gray-800 text-dark-text-secondary hover:bg-gray-700'
            }`}
          >
            {pair}
          </button>
        );
      })}
    </div>
  );
}
