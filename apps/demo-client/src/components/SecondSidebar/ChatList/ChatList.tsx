import { Text, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { chats, getChatDisplayName, getLastMessage, formatTime } from '../../../data/mockData';
import Avatar from '../../shared/Avatar/Avatar';
import Badge from '../../shared/Badge/Badge';
import styles from './ChatList.module.css';

const useStyles = makeStyles({
  itemHover: {
    ':hover': {
      backgroundColor: tokens.colorSubtleBackgroundHover,
    },
  },
  selected: {
    backgroundColor: tokens.colorSubtleBackgroundSelected,
    borderLeftColor: tokens.colorBrandForeground1,
  },
  name: {
    color: tokens.colorNeutralForeground1,
  },
  nameUnread: {
    fontWeight: 600,
  },
  time: {
    color: tokens.colorNeutralForeground3,
  },
  preview: {
    color: tokens.colorNeutralForeground2,
  },
  previewUnread: {
    color: tokens.colorNeutralForeground1,
  },
});

interface ChatListProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function ChatList({ selectedId, onSelect }: ChatListProps) {
  const fluentStyles = useStyles();

  return (
    <div className={styles.list}>
      {chats.map(chat => {
        const displayName = getChatDisplayName(chat);
        const lastMsg = getLastMessage(chat);
        const time = formatTime(chat.lastActivity);
        const mainParticipant = chat.participants[0];
        const isSelected = chat.id === selectedId;
        const isUnread = chat.unreadCount > 0;

        return (
          <button
            key={chat.id}
            className={mergeClasses(
              styles.item,
              fluentStyles.itemHover,
              isSelected && mergeClasses(styles.selected, fluentStyles.selected),
              isUnread && styles.unread,
            )}
            onClick={() => onSelect(chat.id)}
          >
            <Avatar
              name={displayName}
              size="large"
              status={chat.type === 'oneOnOne' ? mainParticipant.status : undefined}
            />
            <div className={styles.textBlock}>
              <div className={styles.topRow}>
                <Text
                  className={mergeClasses(
                    styles.name,
                    fluentStyles.name,
                    isUnread && fluentStyles.nameUnread,
                  )}
                  truncate
                  wrap={false}
                >
                  {displayName}
                </Text>
                <Text className={mergeClasses(styles.time, fluentStyles.time)} size={100}>
                  {time}
                </Text>
              </div>
              <div className={styles.bottomRow}>
                <Text
                  className={mergeClasses(
                    styles.preview,
                    isUnread ? fluentStyles.previewUnread : fluentStyles.preview,
                  )}
                  truncate
                  wrap={false}
                >
                  {lastMsg}
                </Text>
                {isUnread && <Badge count={chat.unreadCount} />}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
