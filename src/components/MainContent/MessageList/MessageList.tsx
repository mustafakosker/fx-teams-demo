import type { ChatMessage } from '../../../types';
import { getUserById, formatMessageTime } from '../../../data/mockData';
import Avatar from '../../shared/Avatar/Avatar';
import styles from './MessageList.module.css';

interface MessageListProps {
  messages: ChatMessage[];
}

function getDateLabel(timestamp: string): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  return date.toLocaleDateString([], { month: 'long', day: 'numeric', year: 'numeric' });
}

export default function MessageList({ messages }: MessageListProps) {
  let lastDate = '';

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
                  <span className={styles.dateLabel}>{dateLabel}</span>
                </div>
              )}
              <div className={styles.message}>
                <Avatar name={sender?.name ?? 'Unknown'} size="medium" />
                <div className={styles.messageBody}>
                  <div className={styles.messageHeader}>
                    <span className={styles.senderName}>{sender?.name ?? 'Unknown'}</span>
                    <span className={styles.timestamp}>{formatMessageTime(msg.timestamp)}</span>
                  </div>
                  <p className={styles.content}>{msg.content}</p>
                  {msg.reactions && msg.reactions.length > 0 && (
                    <div className={styles.reactions}>
                      {msg.reactions.map((r, i) => (
                        <span key={i} className={styles.reaction}>
                          {r.emoji} {r.count}
                        </span>
                      ))}
                    </div>
                  )}
                  {msg.replyCount && msg.replyCount > 0 && (
                    <button className={styles.replyCount}>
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
