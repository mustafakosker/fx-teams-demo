import type { ViewType } from '../../types';
import { chats } from '../../data/mockData';
import { useFxRoll } from '../../context/FxRollContext';
import RailItem from './RailItem';
import {
  ActivityIcon, ChatIcon, TeamsIcon,
  CalendarIcon, CallsIcon, FilesIcon,
  FxRollIcon, AppsIcon, HelpIcon
} from '../shared/icons';
import styles from './AppRail.module.css';

interface AppRailProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const totalUnread = chats.reduce((sum, c) => sum + c.unreadCount, 0);

export default function AppRail({ activeView, onViewChange }: AppRailProps) {
  const { state } = useFxRoll();

  return (
    <nav className={styles.rail}>
      <div className={styles.top}>
        <RailItem icon={<ActivityIcon />} label="Activity" active={activeView === 'activity'} onClick={() => onViewChange('activity')} badgeCount={2} />
        <RailItem icon={<ChatIcon />} label="Chat" active={activeView === 'chat'} onClick={() => onViewChange('chat')} badgeCount={totalUnread} />
        <RailItem icon={<TeamsIcon />} label="Teams" active={activeView === 'teams'} onClick={() => onViewChange('teams')} />
        <RailItem icon={<CalendarIcon />} label="Calendar" active={activeView === 'calendar'} onClick={() => onViewChange('calendar')} />
        <RailItem icon={<CallsIcon />} label="Calls" active={activeView === 'calls'} onClick={() => onViewChange('calls')} />
        <RailItem icon={<FilesIcon />} label="Files" active={activeView === 'files'} onClick={() => onViewChange('files')} />
        <RailItem icon={<FxRollIcon />} label="FX Rolls" active={activeView === 'fxroll'} onClick={() => onViewChange('fxroll')} badgeCount={state.unreadCount} />
      </div>
      <div className={styles.bottom}>
        <RailItem icon={<AppsIcon />} label="Apps" active={false} onClick={() => {}} />
        <RailItem icon={<HelpIcon />} label="Help" active={false} onClick={() => {}} />
      </div>
    </nav>
  );
}
