import { CLIENT_POOL } from '@eliza/shared';

interface ClientFilterProps {
  selected: string[];
  onChange: (clients: string[]) => void;
}

export default function ClientFilter({
  selected,
  onChange,
}: ClientFilterProps) {
  const allSelected = selected.length === 0;

  const handleToggleAll = () => {
    onChange([]);
  };

  const handleToggle = (clientId: string) => {
    if (selected.includes(clientId)) {
      onChange(selected.filter((c) => c !== clientId));
    } else {
      onChange([...selected, clientId]);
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

      {CLIENT_POOL.map((client) => {
        const isSelected = selected.includes(client.id);
        return (
          <button
            key={client.id}
            onClick={() => handleToggle(client.id)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              isSelected
                ? 'bg-fx-accent text-white'
                : 'bg-gray-800 text-dark-text-secondary hover:bg-gray-700'
            }`}
          >
            {client.name}
          </button>
        );
      })}
    </div>
  );
}
