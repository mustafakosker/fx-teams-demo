import { ChatIcon } from '../../shared/icons';
import { Text, makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import styles from './EmptyState.module.css';

const useStyles = makeStyles({
  empty: {
    backgroundColor: tokens.colorNeutralBackground2,
  },
  icon: {
    color: tokens.colorNeutralForeground3,
  },
});

export default function EmptyState() {
  const fluentStyles = useStyles();

  return (
    <div className={mergeClasses(styles.empty, fluentStyles.empty)}>
      <div className={mergeClasses(styles.icon, fluentStyles.icon)}>
        <ChatIcon size={48} />
      </div>
      <Text size={500} weight="semibold" block>
        Select a chat to start messaging
      </Text>
      <Text size={300} block>
        Choose a conversation from the left panel to view messages.
      </Text>
    </div>
  );
}
