import type { ViewType } from '../../types';
import { Text, makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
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

const viewTitles: Partial<Record<ViewType, string>> = {
  activity: 'Activity',
  chat: 'Chat',
  teams: 'Teams',
  calendar: 'Calendar',
  calls: 'Calls',
  files: 'Files',
  fxroll: 'FX Roll Alerts',
};

const useStyles = makeStyles({
  sidebar: {
    backgroundColor: tokens.colorNeutralBackground3,
    borderRight: `1px solid ${tokens.colorNeutralStroke2}`,
  },
});

export default function SecondSidebar({ activeView, selectedChatId, onSelectChat }: SecondSidebarProps) {
  const fluentStyles = useStyles();

  return (
    <aside className={mergeClasses(styles.sidebar, fluentStyles.sidebar)}>
      <div className={styles.header}>
        <Text weight="semibold" size={400}>{viewTitles[activeView] ?? activeView}</Text>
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
