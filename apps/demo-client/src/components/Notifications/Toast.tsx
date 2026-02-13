import { useEffect } from 'react';
import type { ToastNotification } from '../../types';
import { formatRelativeTime } from '../../data/fxMockData';
import { FxRollIcon, CloseIcon } from '../shared/icons';
import styles from './Toast.module.css';

interface ToastProps {
  notification: ToastNotification;
  onDismiss: () => void;
  onClick: () => void;
}

export default function Toast({ notification, onDismiss, onClick }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 8000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div className={styles.toast} onClick={onClick} role="alert">
      <div className={styles.iconWrap}>
        <FxRollIcon size={20} />
      </div>
      <div className={styles.body}>
        <div className={styles.topRow}>
          <span className={styles.title}>{notification.title}</span>
          <span className={styles.time}>{formatRelativeTime(notification.createdAt)}</span>
        </div>
        <span className={styles.summary}>{notification.summary}</span>
      </div>
      <button
        className={styles.closeBtn}
        onClick={(e) => { e.stopPropagation(); onDismiss(); }}
        title="Dismiss"
      >
        <CloseIcon size={14} />
      </button>
    </div>
  );
}
