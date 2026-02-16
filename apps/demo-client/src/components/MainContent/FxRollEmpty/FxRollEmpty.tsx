import { FxRollIcon } from '../../shared/icons';
import { Text, makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import styles from './FxRollEmpty.module.css';

const useStyles = makeStyles({
  empty: {
    backgroundColor: tokens.colorNeutralBackground2,
  },
  icon: {
    color: tokens.colorNeutralForeground3,
  },
});

export default function FxRollEmpty() {
  const fluentStyles = useStyles();

  return (
    <div className={mergeClasses(styles.empty, fluentStyles.empty)}>
      <div className={mergeClasses(styles.icon, fluentStyles.icon)}>
        <FxRollIcon size={48} />
      </div>
      <Text size={500} weight="semibold" block>
        Select an FX Roll alert
      </Text>
      <Text size={300} block>
        Choose an alert from the left panel to view details and trade.
      </Text>
    </div>
  );
}
