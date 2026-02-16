import type { ChatMessage } from '../../../types';
import { getUserById, formatMessageTime } from '../../../data/mockData';
import Avatar from '../../shared/Avatar/Avatar';
import { Divider, makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import styles from './MessageList.module.css';

const useStyles = makeStyles({
  message: {
    ':hover': {
      backgroundColor: tokens.colorSubtleBackgroundHover,
    },
  },
  senderName: {
    color: tokens.colorNeutralForeground1,
  },
  timestamp: {
    color: tokens.colorNeutralForeground3,
  },
  content: {
    color: tokens.colorNeutralForeground1,
  },
  reaction: {
    backgroundColor: tokens.colorSubtleBackgroundHover,
    borderTopColor: tokens.colorNeutralStroke2,
    borderRightColor: tokens.colorNeutralStroke2,
    borderBottomColor: tokens.colorNeutralStroke2,
    borderLeftColor: tokens.colorNeutralStroke2,
    color: tokens.colorNeutralForeground3,
    ':hover': {
      backgroundColor: tokens.colorSubtleBackgroundPressed,
    },
  },
  replyCount: {
    color: tokens.colorBrandForegroundLink,
  },
});

function getDateLabel(timestamp: string): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  return date.toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' });
}

interface MessageListProps {
  messages: ChatMessage[];
}

export default function MessageList({ messages }: MessageListProps) {
  let lastDate = '';
  const fluentStyles = useStyles();

  return (
    <div className={styles.messageList}>
      <div className={styles.inner}>
        {messages.map(msg => {
          const sender = getUserById(msg.senderId);
          const dateLabel = getDateLabel(msg.timestamp);
          const showDateDivider = dateLabel !== lastDate;
          lastDate = dateLabel;

          return (
            <div key={msg.id}>
              {showDateDivider && (
                <div className={styles.dateDivider}>
                  <Divider>{dateLabel}</Divider>
                </div>
              )}
              <div className={mergeClasses(styles.message, fluentStyles.message)}>
                <Avatar name={sender?.name ?? 'Unknown'} size="medium" />
                <div className={styles.messageBody}>
                  <div className={styles.messageHeader}>
                    <span className={mergeClasses(styles.senderName, fluentStyles.senderName)}>{sender?.name ?? 'Unknown'}</span>
                    <span className={mergeClasses(styles.timestamp, fluentStyles.timestamp)}>{formatMessageTime(msg.timestamp)}</span>
                  </div>
                  <p className={mergeClasses(styles.content, fluentStyles.content)}>{msg.content}</p>
                  {msg.reactions && msg.reactions.length > 0 && (
                    <div className={styles.reactions}>
                      {msg.reactions.map((r, i) => (
                        <span key={i} className={mergeClasses(styles.reaction, fluentStyles.reaction)}>
                          {r.emoji} {r.count}
                        </span>
                      ))}
                    </div>
                  )}
                  {msg.replyCount && msg.replyCount > 0 && (
                    <button className={mergeClasses(styles.replyCount, fluentStyles.replyCount)}>
                      {msg.replyCount} {msg.replyCount === 1 ? 'reply' : 'replies'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
