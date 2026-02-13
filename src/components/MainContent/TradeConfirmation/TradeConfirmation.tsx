import type { FxRollAlert, TradeConfirmation as TradeConfirmationType } from '../../../types';
import { formatRate, formatSwapPoints, formatNotionalFull } from '../../../data/fxMockData';
import { CheckCircleIcon } from '../../shared/icons';
import styles from './TradeConfirmation.module.css';

interface TradeConfirmationProps {
  confirmation: TradeConfirmationType;
  alert: FxRollAlert;
  onDone: () => void;
}

export default function TradeConfirmation({ confirmation, alert, onDone }: TradeConfirmationProps) {
  const executedTime = new Date(confirmation.executedAt).toLocaleString();

  return (
    <div className={styles.confirmation}>
      <div className={styles.successHeader}>
        <span className={styles.checkIcon}><CheckCircleIcon size={36} /></span>
        <h3 className={styles.title}>Trade Confirmed</h3>
      </div>

      <div className={styles.details}>
        <div className={styles.row}>
          <span className={styles.label}>Deal Reference</span>
          <span className={styles.value}>{confirmation.dealRef}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.label}>Executed At</span>
          <span className={styles.value}>{executedTime}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.label}>Currency Pair</span>
          <span className={styles.value}>{alert.currencyPair}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.label}>Notional</span>
          <span className={styles.value}>{formatNotionalFull(alert.notional)} {alert.dealtCurrency}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.label}>Near Leg Rate</span>
          <span className={styles.value}>{formatRate(confirmation.nearLegRate, alert.currencyPair)}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.label}>Far Leg Rate</span>
          <span className={styles.value}>{formatRate(confirmation.farLegRate, alert.currencyPair)}</span>
        </div>
        <div className={styles.row}>
          <span className={styles.label}>Swap Points</span>
          <span className={styles.swapValue}>{formatSwapPoints(confirmation.swapPoints)}</span>
        </div>
      </div>

      <button className={styles.doneBtn} onClick={onDone}>Done</button>
    </div>
  );
}
