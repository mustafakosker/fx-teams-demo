import { activityItems, formatTime } from '../../../data/mockData';
import Avatar from '../../shared/Avatar/Avatar';
import { MentionIcon, ReplyIcon, ReactionIcon } from '../../shared/icons';
import styles from './ActivityList.module.css';

const typeIcons = {
  mention: <MentionIcon size={14} />,
  reply: <ReplyIcon size={14} />,
  reaction: <ReactionIcon size={14} />,
};

export default function ActivityList() {
  return (
    <div className={styles.list}>
      {activityItems.map(item => (
        <button key={item.id} className={`${styles.item} ${!item.isRead ? styles.unread : ''}`}>
          <Avatar name={item.actor.name} size="medium" status={item.actor.status} />
          <div className={styles.textBlock}>
            <div className={styles.topRow}>
              <span className={styles.typeIcon}>{typeIcons[item.type]}</span>
              <span className={styles.name}>{item.actor.name}</span>
              <span className={styles.time}>{formatTime(item.timestamp)}</span>
            </div>
            <span className={styles.summary}>{item.summary}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
