import { useFxRoll } from '../../../context/FxRollContext';
import { formatNotionalFull, formatRelativeTime } from '../../../data/fxMockData';
import { FxRollIcon, SpinnerIcon, CheckCircleIcon } from '../../shared/icons';
import FxRollEmpty from '../FxRollEmpty/FxRollEmpty';
import PricingPanel from '../PricingPanel/PricingPanel';
import TradeConfirmation from '../TradeConfirmation/TradeConfirmation';
import styles from './FxRollDetail.module.css';

export default function FxRollDetail() {
  const { state, dispatch, requestPrice } = useFxRoll();
  const alert = state.alerts.find(a => a.id === state.selectedAlertId);

  if (!alert) return <FxRollEmpty />;

  const { tradingStage, currentPrice, currentConfirmation } = state;

  return (
    <main className={styles.main}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.headerIcon}><FxRollIcon size={20} /></span>
          <div>
            <h2 className={styles.headerTitle}>FX Roll Alert</h2>
            <span className={styles.headerTime}>{formatRelativeTime(alert.createdAt)}</span>
          </div>
        </div>
        <span className={`${styles.statusBadge} ${styles[`status_${alert.status}`]}`}>
          {alert.status.toUpperCase()}
        </span>
      </header>

      {/* Scrollable content */}
      <div className={styles.content}>
        {/* Alert Card */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.cardTitle}>{alert.currencyPair}</span>
            <span className={styles.cardSubtitle}>FX Roll</span>
          </div>

          <div className={styles.fieldGrid}>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Client</span>
              <span className={styles.fieldValue}>{alert.clientName}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Currency Pair</span>
              <span className={styles.fieldValue}>{alert.currencyPair}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Dealt Currency</span>
              <span className={styles.fieldValue}>{alert.dealtCurrency}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Notional</span>
              <span className={styles.fieldValue}>{formatNotionalFull(alert.notional)} {alert.dealtCurrency}</span>
            </div>

            <div className={styles.divider} />

            <div className={styles.field}>
              <span className={styles.fieldLabel}>Near Leg Date</span>
              <span className={styles.fieldValue}>{alert.nearLeg.date} ({alert.nearLeg.tenor})</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Near Leg Amount</span>
              <span className={styles.fieldValue}>
                <span className={alert.nearLeg.direction === 'Buy' ? styles.buy : styles.sell}>
                  {alert.nearLeg.direction}
                </span> {formatNotionalFull(alert.nearLeg.amount)} {alert.dealtCurrency}
              </span>
            </div>

            <div className={styles.divider} />

            <div className={styles.field}>
              <span className={styles.fieldLabel}>Far Leg Date</span>
              <span className={styles.fieldValue}>{alert.farLeg.date} ({alert.farLeg.tenor})</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Far Leg Amount</span>
              <span className={styles.fieldValue}>
                <span className={alert.farLeg.direction === 'Buy' ? styles.buy : styles.sell}>
                  {alert.farLeg.direction}
                </span> {formatNotionalFull(alert.farLeg.amount)} {alert.dealtCurrency}
              </span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>Far Leg Direction</span>
              <span className={`${styles.fieldValue} ${alert.farLeg.direction === 'Buy' ? styles.buy : styles.sell}`}>
                {alert.farLeg.direction}
              </span>
            </div>
          </div>
        </div>

        {/* Trading Area */}
        <div className={styles.tradingArea}>
          {(tradingStage === 'detail' || tradingStage === 'rejected') && alert.status !== 'accepted' && (
            <div className={styles.actions}>
              {tradingStage === 'rejected' && (
                <p className={styles.rejectedMsg}>Price was rejected. You can request a new price.</p>
              )}
              {alert.status === 'expired' && (
                <p className={styles.rejectedMsg}>Previous price expired. Request a new price.</p>
              )}
              <button
                className={styles.requestBtn}
                onClick={() => requestPrice(alert.id)}
              >
                Request Price
              </button>
            </div>
          )}

          {tradingStage === 'detail' && alert.status === 'accepted' && (
            <div className={styles.completedBanner}>
              <CheckCircleIcon size={24} />
              <div>
                <p className={styles.completedTitle}>Trade Completed</p>
                <p className={styles.completedSub}>This FX Roll has been successfully executed.</p>
              </div>
            </div>
          )}

          {tradingStage === 'requesting' && (
            <div className={styles.loading}>
              <SpinnerIcon size={32} />
              <span>Requesting price...</span>
            </div>
          )}

          {tradingStage === 'priced' && currentPrice && (
            <PricingPanel price={currentPrice} alert={alert} />
          )}

          {tradingStage === 'accepting' && (
            <div className={styles.loading}>
              <SpinnerIcon size={32} />
              <span>Processing trade...</span>
            </div>
          )}

          {tradingStage === 'confirmed' && currentConfirmation && (
            <TradeConfirmation
              confirmation={currentConfirmation}
              alert={alert}
              onDone={() => dispatch({ type: 'SELECT_ALERT', alertId: alert.id })}
            />
          )}
        </div>
      </div>
    </main>
  );
}
