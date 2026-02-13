import { chats, getChatDisplayName, getLastMessage, formatTime } from '../../../data/mockData';
import Avatar from '../../shared/Avatar/Avatar';
import Badge from '../../shared/Badge/Badge';
import styles from './ChatList.module.css';

interface ChatListProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function ChatList({ selectedId, onSelect }: ChatListProps) {
  return (
    <div className={styles.list}>
      {chats.map(chat => {
        const displayName = getChatDisplayName(chat);
        const lastMsg = getLastMessage(chat);
        const time = formatTime(chat.lastActivity);
        const mainParticipant = chat.participants[0];
        const isSelected = chat.id === selectedId;

        return (
          <button
            key={chat.id}
            className={`${styles.item} ${isSelected ? styles.selected : ''} ${chat.unreadCount > 0 ? styles.unread : ''}`}
            onClick={() => onSelect(chat.id)}
          >
            <Avatar
              name={displayName}
              size="large"
              status={chat.type === 'oneOnOne' ? mainParticipant.status : undefined}
            />
            <div className={styles.textBlock}>
              <div className={styles.topRow}>
                <span className={styles.name}>{displayName}</span>
                <span className={styles.time}>{time}</span>
              </div>
              <div className={styles.bottomRow}>
                <span className={styles.preview}>{lastMsg}</span>
                {chat.unreadCount > 0 && <Badge count={chat.unreadCount} />}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
