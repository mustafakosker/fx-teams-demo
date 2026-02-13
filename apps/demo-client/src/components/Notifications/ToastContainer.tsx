import { createPortal } from 'react-dom';
import { useFxRoll } from '../../context/FxRollContext';
import Toast from './Toast';
import styles from './ToastContainer.module.css';

interface ToastContainerProps {
  onAlertClick: (alertId: string) => void;
}

export default function ToastContainer({ onAlertClick }: ToastContainerProps) {
  const { state, dispatch } = useFxRoll();

  const visible = state.notifications
    .filter(n => !n.dismissed)
    .slice(-3);

  if (visible.length === 0) return null;

  return createPortal(
    <div className={styles.container}>
      {visible.map(n => (
        <Toast
          key={n.id}
          notification={n}
          onDismiss={() => dispatch({ type: 'DISMISS_NOTIFICATION', notificationId: n.id })}
          onClick={() => {
            dispatch({ type: 'DISMISS_NOTIFICATION', notificationId: n.id });
            onAlertClick(n.alertId);
          }}
        />
      ))}
    </div>,
    document.body,
  );
}
