import { recentCalls, formatTime } from '../../../data/mockData';
import Avatar from '../../shared/Avatar/Avatar';
import { PhoneInIcon, PhoneOutIcon, PhoneMissedIcon } from '../../shared/icons';
import styles from './CallsList.module.css';

const directionIcons = {
  incoming: <PhoneInIcon size={14} />,
  outgoing: <PhoneOutIcon size={14} />,
  missed: <PhoneMissedIcon size={14} />,
};

export default function CallsList() {
  return (
    <div className={styles.list}>
      {recentCalls.map(call => (
        <button key={call.id} className={styles.item}>
          <Avatar name={call.contact.name} size="medium" status={call.contact.status} />
          <div className={styles.textBlock}>
            <span className={`${styles.name} ${call.direction === 'missed' ? styles.missed : ''}`}>
              {call.contact.name}
            </span>
            <div className={styles.meta}>
              <span className={`${styles.dirIcon} ${call.direction === 'missed' ? styles.missedIcon : ''}`}>
                {directionIcons[call.direction]}
              </span>
              <span className={styles.time}>{formatTime(call.timestamp)}</span>
              {call.duration && <span className={styles.duration}>{call.duration}</span>}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
