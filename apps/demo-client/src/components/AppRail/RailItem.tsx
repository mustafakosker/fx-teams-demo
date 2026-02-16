import type { ReactNode } from 'react';
import { Tooltip, makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import Badge from '../shared/Badge/Badge';
import styles from './RailItem.module.css';

interface RailItemProps {
  icon: ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  badgeCount?: number;
}

const useStyles = makeStyles({
  item: {
    color: tokens.colorNeutralForeground3,
    ':hover': {
      backgroundColor: tokens.colorSubtleBackgroundHover,
      color: tokens.colorNeutralForeground2,
    },
  },
  active: {
    color: tokens.colorNeutralForeground1,
    ':hover': {
      color: tokens.colorNeutralForeground1,
    },
  },
  indicator: {
    backgroundColor: tokens.colorBrandBackground,
  },
});

export default function RailItem({ icon, label, active, onClick, badgeCount = 0 }: RailItemProps) {
  const fluentStyles = useStyles();

  return (
    <Tooltip content={label} relationship="label" positioning="after">
      <button
        className={mergeClasses(
          styles.item,
          fluentStyles.item,
          active && styles.active,
          active && fluentStyles.active,
        )}
        onClick={onClick}
      >
        {active && <span className={mergeClasses(styles.indicator, fluentStyles.indicator)} />}
        <span className={styles.iconWrap}>
          {icon}
          {badgeCount > 0 && (
            <span className={styles.badge}>
              <Badge count={badgeCount} />
            </span>
          )}
        </span>
        <span className={styles.label}>{label}</span>
      </button>
    </Tooltip>
  );
}
