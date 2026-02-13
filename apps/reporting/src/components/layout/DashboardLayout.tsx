import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const routeMeta: Record<string, { title: string; subtitle: string }> = {
  '/': {
    title: 'Overview Dashboard',
    subtitle: 'Real-time FX Roll execution metrics',
  },
  '/executions': {
    title: 'Execution Report',
    subtitle: 'Trade execution analysis and trends',
  },
  '/notifications': {
    title: 'Notification Report',
    subtitle: 'Alert delivery and engagement metrics',
  },
  '/ai-performance': {
    title: 'AI Performance',
    subtitle: 'Recommendation accuracy and feedback',
  },
  '/user-activity': {
    title: 'User Activity',
    subtitle: 'Trader engagement and activity metrics',
  },
};

export default function DashboardLayout() {
  const { pathname } = useLocation();
  const meta = routeMeta[pathname] ?? {
    title: 'Dashboard',
    subtitle: undefined,
  };

  return (
    <div className="flex h-screen bg-dark-bg text-dark-text">
      <Sidebar />

      <div className="ml-64 flex flex-col flex-1 min-h-0">
        <Header title={meta.title} subtitle={meta.subtitle} />

        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
