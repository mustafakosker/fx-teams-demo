import { type ReactNode } from 'react';
import Badge from '../shared/Badge/Badge';
import styles from './RailItem.module.css';

interface RailItemProps {
  icon: ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
  badgeCount?: number;
}

export default function RailItem({ icon, label, active, onClick, badgeCount = 0 }: RailItemProps) {
  return (
    <button
      className={`${styles.item} ${active ? styles.active : ''}`}
      onClick={onClick}
      title={label}
    >
      {active && <span className={styles.indicator} />}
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
  );
}
