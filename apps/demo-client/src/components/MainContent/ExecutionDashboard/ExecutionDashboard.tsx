import { useState, useCallback } from 'react';
import type { FxRollAlert, TradeConfirmation } from '../../../types';
import { SearchRegular, TextSortAscendingRegular } from '@fluentui/react-icons';
import { makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import { useFxRoll } from '../../../context/FxRollContext';
import UpcomingTradeCard from './UpcomingTradeCard';
import OrderTicketModal from './OrderTicketModal';
import NotificationHistoryCard from './NotificationHistoryCard';
import TradeDetailsPopup from './TradeDetailsPopup';
import styles from './ExecutionDashboard.module.css';

const useStyles = makeStyles({
  dashboard: {
    backgroundColor: tokens.colorNeutralBackground2,
  },
  pageTitle: {
    color: tokens.colorNeutralForeground1,
  },
  topBarAction: {
    color: tokens.colorNeutralForeground2,
  },
  emptyTitle: {
    color: tokens.colorNeutralForeground1,
  },
  emptyArrow: {
    color: tokens.colorNeutralForeground3,
  },
  historySectionTitle: {
    color: tokens.colorNeutralForeground1,
  },
  historyEmpty: {
    color: tokens.colorNeutralForeground3,
  },
});

export default function ExecutionDashboard() {
  const { state, dispatch } = useFxRoll();

  // Local state
  const [selectedAlert, setSelectedAlert] = useState<FxRollAlert | null>(null);
  const [viewTradeAlert, setViewTradeAlert] = useState<FxRollAlert | null>(null);
  const [viewTradeConfirmation, setViewTradeConfirmation] = useState<TradeConfirmation | null>(null);

  // Selected alert from sidebar — only show if still active (not accepted/rejected/dismissed)
  const currentAlert = state.selectedAlertId
    ? state.alerts.find(a => a.id === state.selectedAlertId && a.status !== 'accepted' && a.status !== 'rejected' && a.status !== 'dismissed') ?? null
    : null;

  // History alerts: accepted (completed), rejected, or dismissed
  const historyAlerts = state.alerts.filter(a =>
    a.status === 'accepted' || a.status === 'rejected' || a.status === 'dismissed'
  );

  const handleRequestPrice = useCallback((alert: FxRollAlert) => {
    // Mark as read if needed
    if (!alert.isRead) {
      dispatch({ type: 'MARK_READ', alertId: alert.id });
    }
    setSelectedAlert(alert);
  }, [dispatch]);

  const handleModalClose = useCallback(() => {
    setSelectedAlert(null);
  }, []);

  const handleModalComplete = useCallback(() => {
    setSelectedAlert(null);
  }, []);

  const handleViewTrade = useCallback((alert: FxRollAlert) => {
    // Find confirmation for this alert if it exists
    const confirmation = state.currentConfirmation?.alertId === alert.id
      ? state.currentConfirmation
      : null;
    setViewTradeAlert(alert);
    setViewTradeConfirmation(confirmation);
  }, [state.currentConfirmation]);

  const handleCloseTradeDetails = useCallback(() => {
    setViewTradeAlert(null);
    setViewTradeConfirmation(null);
  }, []);

  const getHistoryStatus = (alert: FxRollAlert): 'completed' | 'rejected' | 'dismissed' | 'missed' => {
    if (alert.status === 'accepted') return 'completed';
    if (alert.status === 'rejected') return 'rejected';
    if (alert.status === 'dismissed') return 'dismissed';
    return 'missed';
  };

  const fluentStyles = useStyles();

  return (
    <main className={mergeClasses(styles.dashboard, fluentStyles.dashboard)}>
      {/* Top Bar */}
      <div className={styles.topBar}>
        <h1 className={mergeClasses(styles.pageTitle, fluentStyles.pageTitle)}>Execution</h1>
        <div className={styles.topBarActions}>
          <span className={mergeClasses(styles.topBarAction, fluentStyles.topBarAction)}>
            <TextSortAscendingRegular fontSize={16} />
            Filter
          </span>
          <span className={mergeClasses(styles.topBarAction, fluentStyles.topBarAction)}>
            <SearchRegular fontSize={16} />
            Find
          </span>
        </div>
      </div>

      {/* Selected Trade Section */}
      <div className={styles.upcomingSection}>
        {!currentAlert ? (
          <div className={styles.emptyUpcoming}>
            <div className={mergeClasses(styles.emptyTitle, fluentStyles.emptyTitle)}>
              Select an alert <span className={mergeClasses(styles.emptyArrow, fluentStyles.emptyArrow)}>&larr;</span> from the sidebar
            </div>
          </div>
        ) : (
          <UpcomingTradeCard
            key={currentAlert.id}
            alert={currentAlert}
            onRequestPrice={handleRequestPrice}
          />
        )}
      </div>

      {/* Notification History */}
      <div className={styles.historySection}>
        <div className={mergeClasses(styles.historySectionTitle, fluentStyles.historySectionTitle)}>Notification History</div>
        {historyAlerts.length > 0 ? (
          <div className={styles.historyScroll}>
            {historyAlerts.map(alert => (
              <NotificationHistoryCard
                key={alert.id}
                alert={alert}
                status={getHistoryStatus(alert)}
                onViewTrade={() => handleViewTrade(alert)}
              />
            ))}
          </div>
        ) : (
          <div className={mergeClasses(styles.historyEmpty, fluentStyles.historyEmpty)}>
            No completed or dismissed trades yet.
          </div>
        )}
      </div>

      {/* Order Ticket Modal */}
      {selectedAlert && (
        <OrderTicketModal
          alert={selectedAlert}
          onClose={handleModalClose}
          onComplete={handleModalComplete}
        />
      )}

      {/* Trade Details Popup */}
      {viewTradeAlert && (
        <TradeDetailsPopup
          alert={viewTradeAlert}
          confirmation={viewTradeConfirmation}
          onClose={handleCloseTradeDetails}
        />
      )}
    </main>
  );
}
