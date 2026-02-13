import { Routes, Route } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import OverviewDashboard from './pages/OverviewDashboard';
import ExecutionReport from './pages/ExecutionReport';
import NotificationReport from './pages/NotificationReport';
import AIPerformanceReport from './pages/AIPerformanceReport';
import UserActivityReport from './pages/UserActivityReport';

export default function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<OverviewDashboard />} />
        <Route path="/executions" element={<ExecutionReport />} />
        <Route path="/notifications" element={<NotificationReport />} />
        <Route path="/ai-performance" element={<AIPerformanceReport />} />
        <Route path="/user-activity" element={<UserActivityReport />} />
      </Route>
    </Routes>
  );
}
