import type { FxRollAlert, FxSwapPrice } from '../../../types';
import {
  Card,
  Button,
  Text,
  makeStyles,
  tokens,
  mergeClasses,
} from '@fluentui/react-components';
import { useFxRoll } from '../../../context/FxRollContext';
import { formatRate, formatSwapPoints } from '../../../data/fxMockData';
import CountdownTimer from '../CountdownTimer/CountdownTimer';
import styles from './PricingPanel.module.css';

const useFluentStyles = makeStyles({
  card: {
    borderLeftWidth: '4px',
    borderLeftStyle: 'solid',
    borderLeftColor: tokens.colorPaletteTealForeground2,
  },
  priceLabel: {
    color: tokens.colorNeutralForeground3,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  priceValue: {
    color: tokens.colorNeutralForeground1,
    fontVariantNumeric: 'tabular-nums',
  },
  swapPointsValue: {
    color: tokens.colorPaletteTealForeground2,
    fontVariantNumeric: 'tabular-nums',
  },
  acceptBtn: {
    backgroundColor: tokens.colorPaletteGreenForeground1,
    color: tokens.colorNeutralForegroundOnBrand,
    ':hover': {
      backgroundColor: tokens.colorPaletteGreenForeground1,
      opacity: 0.9,
    },
  },
});

interface PricingPanelProps {
  price: FxSwapPrice;
  alert: FxRollAlert;
}

export default function PricingPanel({ price, alert }: PricingPanelProps) {
  const { dispatch, acceptPrice, rejectPrice } = useFxRoll();
  const fluentStyles = useFluentStyles();

  const handleExpire = () => {
    dispatch({ type: 'PRICE_EXPIRED', alertId: alert.id });
  };

  return (
    <Card className={mergeClasses(styles.panel, fluentStyles.card)}>
      <Text size={400} weight="bold">FX Swap Pricing</Text>

      <CountdownTimer validUntil={price.validUntil} onExpire={handleExpire} />

      <div className={styles.priceGrid}>
        <div className={styles.priceRow}>
          <Text size={200} weight="semibold" className={fluentStyles.priceLabel}>Near Leg Rate</Text>
          <Text size={400} weight="semibold" className={fluentStyles.priceValue}>{formatRate(price.nearLegRate, alert.currencyPair)}</Text>
        </div>
        <div className={styles.priceRow}>
          <Text size={200} weight="semibold" className={fluentStyles.priceLabel}>Far Leg Rate</Text>
          <Text size={400} weight="semibold" className={fluentStyles.priceValue}>{formatRate(price.farLegRate, alert.currencyPair)}</Text>
        </div>
        <div className={mergeClasses(styles.priceRow, styles.highlight)}>
          <Text size={200} weight="semibold" className={fluentStyles.priceLabel}>Swap Points</Text>
          <Text size={400} weight="bold" className={fluentStyles.swapPointsValue}>{formatSwapPoints(price.swapPoints)}</Text>
        </div>
        <div className={styles.priceRow}>
          <Text size={200} weight="semibold" className={fluentStyles.priceLabel}>All-in Rate</Text>
          <Text size={400} weight="semibold" className={fluentStyles.priceValue}>{formatRate(price.allInRate, alert.currencyPair)}</Text>
        </div>
        <div className={styles.priceRow}>
          <Text size={200} weight="semibold" className={fluentStyles.priceLabel}>Bid/Offer Spread</Text>
          <Text size={400} weight="semibold" className={fluentStyles.priceValue}>{price.bidOfferSpread.toFixed(1)} pips</Text>
        </div>
      </div>

      <div className={styles.actions}>
        <Button
          appearance="primary"
          className={fluentStyles.acceptBtn}
          onClick={() => acceptPrice(alert.id)}
        >
          Accept
        </Button>
        <Button
          appearance="outline"
          onClick={() => rejectPrice(alert.id)}
        >
          Reject
        </Button>
      </div>
    </Card>
  );
}
