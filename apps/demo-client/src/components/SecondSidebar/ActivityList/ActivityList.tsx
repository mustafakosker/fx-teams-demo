import { Text, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { activityItems, formatTime } from '../../../data/mockData';
import Avatar from '../../shared/Avatar/Avatar';
import { MentionIcon, ReplyIcon, ReactionIcon } from '../../shared/icons';
import styles from './ActivityList.module.css';

const useStyles = makeStyles({
  itemHover: {
    ':hover': {
      backgroundColor: tokens.colorSubtleBackgroundHover,
    },
  },
  unread: {
    backgroundColor: tokens.colorSubtleBackgroundLightAlphaHover,
  },
  typeIcon: {
    color: tokens.colorBrandForeground2,
  },
  name: {
    color: tokens.colorNeutralForeground1,
  },
  time: {
    color: tokens.colorNeutralForeground3,
  },
  summary: {
    color: tokens.colorNeutralForeground2,
  },
});

const typeIcons = {
  mention: <MentionIcon size={14} />,
  reply: <ReplyIcon size={14} />,
  reaction: <ReactionIcon size={14} />,
};

export default function ActivityList() {
  const fluentStyles = useStyles();

  return (
    <div className={styles.list}>
      {activityItems.map(item => (
        <button
          key={item.id}
          className={mergeClasses(
            styles.item,
            fluentStyles.itemHover,
            !item.isRead && mergeClasses(styles.unread, fluentStyles.unread),
          )}
        >
          <Avatar name={item.actor.name} size="medium" status={item.actor.status} />
          <div className={styles.textBlock}>
            <div className={styles.topRow}>
              <span className={mergeClasses(styles.typeIcon, fluentStyles.typeIcon)}>
                {typeIcons[item.type]}
              </span>
              <Text className={mergeClasses(styles.name, fluentStyles.name)} weight="semibold" size={200}>
                {item.actor.name}
              </Text>
              <Text className={mergeClasses(styles.time, fluentStyles.time)} size={100}>
                {formatTime(item.timestamp)}
              </Text>
            </div>
            <Text
              className={mergeClasses(styles.summary, fluentStyles.summary)}
              truncate
              wrap={false}
              size={200}
            >
              {item.summary}
            </Text>
          </div>
        </button>
      ))}
    </div>
  );
}
