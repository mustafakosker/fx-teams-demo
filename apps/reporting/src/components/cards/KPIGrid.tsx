import type { ReactNode } from 'react';

interface KPIGridProps {
  children: ReactNode;
}

export default function KPIGrid({ children }: KPIGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {children}
    </div>
  );
}
