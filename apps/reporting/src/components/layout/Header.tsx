import { Calendar } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="h-16 px-6 border-b border-dark-border bg-dark-bg/80 backdrop-blur flex items-center justify-between shrink-0">
      <div>
        <h1 className="text-xl font-semibold text-white">{title}</h1>
        {subtitle && (
          <p className="text-sm text-dark-text-secondary">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-2 rounded-lg bg-gray-800 border border-dark-border px-3 py-1.5 text-sm text-dark-text-secondary">
        <Calendar className="h-4 w-4 text-dark-text-muted" />
        <span>Last 90 days</span>
      </div>
    </header>
  );
}
