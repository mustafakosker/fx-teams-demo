import type { FxRollAlert, FxSwapPrice } from '../../../types';
import { useFxRoll } from '../../../context/FxRollContext';
import { formatRate, formatSwapPoints } from '../../../data/fxMockData';
import CountdownTimer from '../CountdownTimer/CountdownTimer';
import styles from './PricingPanel.module.css';

interface PricingPanelProps {
  price: FxSwapPrice;
  alert: FxRollAlert;
}

export default function PricingPanel({ price, alert }: PricingPanelProps) {
  const { dispatch, acceptPrice, rejectPrice } = useFxRoll();

  const handleExpire = () => {
    dispatch({ type: 'PRICE_EXPIRED', alertId: alert.id });
  };

  return (
    <div className={styles.panel}>
      <h3 className={styles.title}>FX Swap Pricing</h3>

      <CountdownTimer validUntil={price.validUntil} onExpire={handleExpire} />

      <div className={styles.priceGrid}>
        <div className={styles.priceRow}>
          <span className={styles.priceLabel}>Near Leg Rate</span>
          <span className={styles.priceValue}>{formatRate(price.nearLegRate, alert.currencyPair)}</span>
        </div>
        <div className={styles.priceRow}>
          <span className={styles.priceLabel}>Far Leg Rate</span>
          <span className={styles.priceValue}>{formatRate(price.farLegRate, alert.currencyPair)}</span>
        </div>
        <div className={`${styles.priceRow} ${styles.highlight}`}>
          <span className={styles.priceLabel}>Swap Points</span>
          <span className={styles.swapPointsValue}>{formatSwapPoints(price.swapPoints)}</span>
        </div>
        <div className={styles.priceRow}>
          <span className={styles.priceLabel}>All-in Rate</span>
          <span className={styles.priceValue}>{formatRate(price.allInRate, alert.currencyPair)}</span>
        </div>
        <div className={styles.priceRow}>
          <span className={styles.priceLabel}>Bid/Offer Spread</span>
          <span className={styles.priceValue}>{price.bidOfferSpread.toFixed(1)} pips</span>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.acceptBtn} onClick={() => acceptPrice(alert.id)}>
          Accept
        </button>
        <button className={styles.rejectBtn} onClick={() => rejectPrice(alert.id)}>
          Reject
        </button>
      </div>
    </div>
  );
}
