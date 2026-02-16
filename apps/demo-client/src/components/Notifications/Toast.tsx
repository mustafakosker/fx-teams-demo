import { useEffect } from 'react';
import type { ToastNotification } from '../../types';
import { formatRelativeTime } from '../../data/fxMockData';
import { FxRollIcon, CloseIcon } from '../shared/icons';
import { Button, Text, makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import styles from './Toast.module.css';

const useStyles = makeStyles({
  toast: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderTopColor: tokens.colorNeutralStroke1,
    borderRightColor: tokens.colorNeutralStroke1,
    borderBottomColor: tokens.colorNeutralStroke1,
    borderLeftColor: tokens.colorBrandBackground,
    boxShadow: tokens.shadow8,
  },
  toastHover: {
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  iconWrap: {
    color: tokens.colorBrandBackground,
  },
  title: {
    color: tokens.colorNeutralForeground1,
  },
  time: {
    color: tokens.colorNeutralForeground3,
  },
  summary: {
    color: tokens.colorNeutralForeground2,
  },
});

interface ToastProps {
  notification: ToastNotification;
  onDismiss: () => void;
  onClick: () => void;
}

export default function Toast({ notification, onDismiss, onClick }: ToastProps) {
  const fluentStyles = useStyles();

  useEffect(() => {
    const timer = setTimeout(onDismiss, 8000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  return (
    <div
      className={mergeClasses(styles.toast, fluentStyles.toast, fluentStyles.toastHover)}
      onClick={onClick}
      role="alert"
    >
      <div className={mergeClasses(styles.iconWrap, fluentStyles.iconWrap)}>
        <FxRollIcon size={20} />
      </div>
      <div className={styles.body}>
        <div className={styles.topRow}>
          <Text className={mergeClasses(styles.title, fluentStyles.title)} weight="bold" size={200}>
            {notification.title}
          </Text>
          <Text className={mergeClasses(styles.time, fluentStyles.time)} size={100}>
            {formatRelativeTime(notification.createdAt)}
          </Text>
        </div>
        <Text className={mergeClasses(styles.summary, fluentStyles.summary)} size={200}>
          {notification.summary}
        </Text>
      </div>
      <Button
        appearance="subtle"
        size="small"
        icon={<CloseIcon size={16} />}
        onClick={(e) => { e.stopPropagation(); onDismiss(); }}
        title="Dismiss"
      />
    </div>
  );
}
