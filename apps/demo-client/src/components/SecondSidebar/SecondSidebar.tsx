import type { ViewType } from '../../types';
import ChatList from './ChatList/ChatList';
import TeamsList from './TeamsList/TeamsList';
import ActivityList from './ActivityList/ActivityList';
import CalendarPanel from './CalendarPanel/CalendarPanel';
import CallsList from './CallsList/CallsList';
import FilesList from './FilesList/FilesList';
import FxRollList from './FxRollList/FxRollList';
import styles from './SecondSidebar.module.css';

interface SecondSidebarProps {
  activeView: ViewType;
  selectedChatId: string | null;
  onSelectChat: (id: string) => void;
}

const viewTitles: Record<ViewType, string> = {
  activity: 'Activity',
  chat: 'Chat',
  teams: 'Teams',
  calendar: 'Calendar',
  calls: 'Calls',
  files: 'Files',
  fxroll: 'FX Roll Alerts',
};

export default function SecondSidebar({ activeView, selectedChatId, onSelectChat }: SecondSidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <h2 className={styles.title}>{viewTitles[activeView]}</h2>
      </div>
      <div className={styles.content}>
        {activeView === 'chat' && <ChatList selectedId={selectedChatId} onSelect={onSelectChat} />}
        {activeView === 'teams' && <TeamsList />}
        {activeView === 'activity' && <ActivityList />}
        {activeView === 'calendar' && <CalendarPanel />}
        {activeView === 'calls' && <CallsList />}
        {activeView === 'files' && <FilesList />}
        {activeView === 'fxroll' && <FxRollList />}
      </div>
    </aside>
  );
}
