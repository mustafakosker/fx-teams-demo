import { useFxRoll } from '../../../context/FxRollContext';
import { formatNotional, formatRelativeTime } from '../../../data/fxMockData';
import Badge from '../../shared/Badge/Badge';
import styles from './FxRollList.module.css';

const statusColors: Record<string, string> = {
  new: 'var(--fx-accent)',
  viewed: 'var(--teams-text-tertiary)',
  priced: 'var(--fx-swap-points)',
  accepted: 'var(--fx-buy)',
  rejected: 'var(--fx-sell)',
  expired: 'var(--teams-text-tertiary)',
};

export default function FxRollList() {
  const { state, dispatch } = useFxRoll();

  if (state.alerts.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyText}>No FX Roll alerts yet.</p>
        <p className={styles.emptyHint}>Alerts will appear here automatically.</p>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {state.alerts.map(alert => {
        const isSelected = state.selectedAlertId === alert.id;
        return (
          <button
            key={alert.id}
            className={`${styles.item} ${isSelected ? styles.selected : ''} ${!alert.isRead ? styles.unread : ''}`}
            onClick={() => dispatch({ type: 'SELECT_ALERT', alertId: alert.id })}
          >
            <span className={styles.statusDot} style={{ backgroundColor: statusColors[alert.status] }} />
            <div className={styles.textBlock}>
              <div className={styles.topRow}>
                <span className={styles.pair}>{alert.currencyPair}</span>
                <span className={styles.time}>{formatRelativeTime(alert.createdAt)}</span>
              </div>
              <div className={styles.middleRow}>
                <span className={styles.client}>{alert.clientGroupId}</span>
                {!alert.isRead && <Badge count={1} />}
              </div>
              <span className={styles.summary}>
                {alert.nearLeg.direction} {formatNotional(alert.notional)} {alert.dealtCurrency} | {alert.nearLeg.tenor}/{alert.farLeg.tenor}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
