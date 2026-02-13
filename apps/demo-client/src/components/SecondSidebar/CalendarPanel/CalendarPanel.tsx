import { calendarEvents } from '../../../data/mockData';
import { VideoIcon } from '../../shared/icons';
import styles from './CalendarPanel.module.css';

export default function CalendarPanel() {
  return (
    <div className={styles.panel}>
      <div className={styles.dateHeader}>
        <span className={styles.today}>Today</span>
        <span className={styles.date}>February 13, 2026</span>
      </div>
      <div className={styles.events}>
        {calendarEvents.map(event => (
          <div key={event.id} className={styles.event}>
            <div className={styles.timeCol}>
              <span className={styles.startTime}>{event.startTime}</span>
              <span className={styles.endTime}>{event.endTime}</span>
            </div>
            <div className={styles.details}>
              <span className={styles.eventTitle}>{event.title}</span>
              <span className={styles.organizer}>{event.organizer.name}</span>
              {event.isOnline && (
                <button className={styles.joinBtn}>
                  <VideoIcon size={14} />
                  <span>Join</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
