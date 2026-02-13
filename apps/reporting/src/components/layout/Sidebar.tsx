import { NavLink } from 'react-router-dom';
import {
  BarChart3,
  LayoutDashboard,
  ArrowLeftRight,
  Bell,
  Brain,
  Users,
} from 'lucide-react';

const navItems = [
  { to: '/', label: 'Overview', icon: LayoutDashboard },
  { to: '/executions', label: 'Executions', icon: ArrowLeftRight },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/ai-performance', label: 'AI Performance', icon: Brain },
  { to: '/user-activity', label: 'User Activity', icon: Users },
];

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-gray-950 border-r border-dark-border flex flex-col">
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-5 h-16 border-b border-dark-border shrink-0">
        <BarChart3 className="h-6 w-6 text-fx-accent" />
        <span className="text-base font-semibold text-white tracking-tight">
          Eliza Execution
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors',
                isActive
                  ? 'bg-gray-800 text-fx-accent border-l-2 border-fx-accent'
                  : 'text-dark-text-secondary hover:bg-gray-900 hover:text-dark-text',
              ].join(' ')
            }
          >
            <Icon className="h-4.5 w-4.5 shrink-0" size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-dark-border text-xs text-dark-text-muted">
        FX Roll Reporting v1.0
      </div>
    </aside>
  );
}
