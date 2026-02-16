import { Text, Button, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { calendarEvents } from '../../../data/mockData';
import { VideoIcon } from '../../shared/icons';
import styles from './CalendarPanel.module.css';

const useStyles = makeStyles({
  today: {
    color: tokens.colorBrandForeground2,
  },
  date: {
    color: tokens.colorNeutralForeground2,
  },
  event: {
    borderLeftColor: tokens.colorBrandForeground1,
    ':hover': {
      backgroundColor: tokens.colorSubtleBackgroundHover,
    },
  },
  startTime: {
    color: tokens.colorNeutralForeground1,
  },
  endTime: {
    color: tokens.colorNeutralForeground3,
  },
  eventTitle: {
    color: tokens.colorNeutralForeground1,
  },
  organizer: {
    color: tokens.colorNeutralForeground2,
  },
});

export default function CalendarPanel() {
  const fluentStyles = useStyles();

  return (
    <div className={styles.panel}>
      <div className={styles.dateHeader}>
        <Text className={mergeClasses(styles.today, fluentStyles.today)} weight="semibold">
          Today
        </Text>
        <Text className={mergeClasses(styles.date, fluentStyles.date)} size={200}>
          February 13, 2026
        </Text>
      </div>
      <div className={styles.events}>
        {calendarEvents.map(event => (
          <div key={event.id} className={mergeClasses(styles.event, fluentStyles.event)}>
            <div className={styles.timeCol}>
              <Text className={mergeClasses(styles.startTime, fluentStyles.startTime)} weight="semibold" size={200}>
                {event.startTime}
              </Text>
              <Text className={mergeClasses(styles.endTime, fluentStyles.endTime)} size={100}>
                {event.endTime}
              </Text>
            </div>
            <div className={styles.details}>
              <Text
                className={mergeClasses(styles.eventTitle, fluentStyles.eventTitle)}
                weight="semibold"
                truncate
                wrap={false}
                size={200}
              >
                {event.title}
              </Text>
              <Text className={mergeClasses(styles.organizer, fluentStyles.organizer)} size={200}>
                {event.organizer.name}
              </Text>
              {event.isOnline && (
                <Button appearance="primary" size="small" icon={<VideoIcon size={14} />} className={styles.joinBtn}>
                  Join
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
