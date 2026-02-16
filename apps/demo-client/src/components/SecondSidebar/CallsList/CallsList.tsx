import { Text, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { recentCalls, formatTime } from '../../../data/mockData';
import Avatar from '../../shared/Avatar/Avatar';
import { PhoneInIcon, PhoneOutIcon, PhoneMissedIcon } from '../../shared/icons';
import styles from './CallsList.module.css';

const useStyles = makeStyles({
  itemHover: {
    ':hover': {
      backgroundColor: tokens.colorSubtleBackgroundHover,
    },
  },
  name: {
    color: tokens.colorNeutralForeground1,
  },
  missed: {
    color: tokens.colorPaletteRedForeground1,
  },
  dirIcon: {
    color: tokens.colorNeutralForeground3,
  },
  missedIcon: {
    color: tokens.colorPaletteRedForeground1,
  },
  time: {
    color: tokens.colorNeutralForeground3,
  },
  duration: {
    color: tokens.colorNeutralForeground2,
  },
});

const directionIcons = {
  incoming: <PhoneInIcon size={14} />,
  outgoing: <PhoneOutIcon size={14} />,
  missed: <PhoneMissedIcon size={14} />,
};

export default function CallsList() {
  const fluentStyles = useStyles();

  return (
    <div className={styles.list}>
      {recentCalls.map(call => (
        <button key={call.id} className={mergeClasses(styles.item, fluentStyles.itemHover)}>
          <Avatar name={call.contact.name} size="medium" status={call.contact.status} />
          <div className={styles.textBlock}>
            <Text
              className={mergeClasses(
                styles.name,
                call.direction === 'missed' ? fluentStyles.missed : fluentStyles.name,
              )}
            >
              {call.contact.name}
            </Text>
            <div className={styles.meta}>
              <span
                className={mergeClasses(
                  styles.dirIcon,
                  call.direction === 'missed' ? fluentStyles.missedIcon : fluentStyles.dirIcon,
                )}
              >
                {directionIcons[call.direction]}
              </span>
              <Text className={mergeClasses(styles.time, fluentStyles.time)} size={200}>
                {formatTime(call.timestamp)}
              </Text>
              {call.duration && (
                <Text className={mergeClasses(styles.duration, fluentStyles.duration)} size={200}>
                  {call.duration}
                </Text>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
