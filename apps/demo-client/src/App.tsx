import { useState } from 'react';
import type { ViewType } from './types';
import { ThemeProvider } from './context/ThemeContext';
import { FxRollProvider, useFxRoll } from './context/FxRollContext';
import TitleBar from './components/TitleBar/TitleBar';
import AppRail from './components/AppRail/AppRail';
import SecondSidebar from './components/SecondSidebar/SecondSidebar';
import MainContent from './components/MainContent/MainContent';
import ToastContainer from './components/Notifications/ToastContainer';
import DemoControls from './components/DemoControls/DemoControls';
import styles from './App.module.css';

function AppShell() {
  const [activeView, setActiveView] = useState<ViewType>('chat');
  const [selectedChatId, setSelectedChatId] = useState<string | null>('c1');
  const { dispatch } = useFxRoll();

  const handleAlertClick = (alertId: string) => {
    setActiveView('fxroll');
    dispatch({ type: 'SELECT_ALERT', alertId });
  };

  const hideSidebar = activeView === 'fxroll';

  return (
    <>
      <div className={hideSidebar ? `${styles.shell} ${styles.noSidebar}` : styles.shell}>
        <TitleBar />
        <AppRail activeView={activeView} onViewChange={setActiveView} />
        {!hideSidebar && (
          <SecondSidebar
            activeView={activeView}
            selectedChatId={selectedChatId}
            onSelectChat={setSelectedChatId}
          />
        )}
        <MainContent activeView={activeView} selectedChatId={selectedChatId} />
      </div>
      <ToastContainer onAlertClick={handleAlertClick} />
      <DemoControls />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <FxRollProvider>
        <AppShell />
      </FxRollProvider>
    </ThemeProvider>
  );
}
