import type { FxRollAlert, TradeConfirmation as TradeConfirmationType } from '../../../types';
import {
  Card,
  Button,
  Text,
  makeStyles,
  tokens,
  mergeClasses,
} from '@fluentui/react-components';
import { formatRate, formatSwapPoints, formatNotionalFull } from '../../../data/fxMockData';
import { CheckCircleIcon } from '../../shared/icons';
import styles from './TradeConfirmation.module.css';

const useFluentStyles = makeStyles({
  card: {
    borderLeftWidth: '4px',
    borderLeftStyle: 'solid',
    borderLeftColor: tokens.colorPaletteGreenForeground1,
  },
  checkIcon: {
    color: tokens.colorPaletteGreenForeground1,
    display: 'flex',
  },
  title: {
    color: tokens.colorPaletteGreenForeground1,
  },
  label: {
    color: tokens.colorNeutralForeground3,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  value: {
    color: tokens.colorNeutralForeground1,
    fontVariantNumeric: 'tabular-nums',
  },
  swapValue: {
    color: tokens.colorPaletteTealForeground2,
    fontVariantNumeric: 'tabular-nums',
  },
});

interface TradeConfirmationProps {
  confirmation: TradeConfirmationType;
  alert: FxRollAlert;
  onDone: () => void;
}

export default function TradeConfirmation({ confirmation, alert, onDone }: TradeConfirmationProps) {
  const executedTime = new Date(confirmation.executedAt).toLocaleString();
  const fluentStyles = useFluentStyles();

  return (
    <Card className={mergeClasses(styles.confirmation, fluentStyles.card)}>
      <div className={styles.successHeader}>
        <span className={fluentStyles.checkIcon}><CheckCircleIcon size={36} /></span>
        <Text size={500} weight="bold" className={fluentStyles.title}>Trade Confirmed</Text>
      </div>

      <div className={styles.details}>
        <div className={styles.row}>
          <Text size={200} weight="semibold" className={fluentStyles.label}>Deal Reference</Text>
          <Text size={300} weight="semibold" className={fluentStyles.value}>{confirmation.dealRef}</Text>
        </div>
        <div className={styles.row}>
          <Text size={200} weight="semibold" className={fluentStyles.label}>Executed At</Text>
          <Text size={300} weight="semibold" className={fluentStyles.value}>{executedTime}</Text>
        </div>
        <div className={styles.row}>
          <Text size={200} weight="semibold" className={fluentStyles.label}>Currency Pair</Text>
          <Text size={300} weight="semibold" className={fluentStyles.value}>{alert.currencyPair}</Text>
        </div>
        <div className={styles.row}>
          <Text size={200} weight="semibold" className={fluentStyles.label}>Notional</Text>
          <Text size={300} weight="semibold" className={fluentStyles.value}>{formatNotionalFull(alert.notional)} {alert.dealtCurrency}</Text>
        </div>
        <div className={styles.row}>
          <Text size={200} weight="semibold" className={fluentStyles.label}>Near Leg Rate</Text>
          <Text size={300} weight="semibold" className={fluentStyles.value}>{formatRate(confirmation.nearLegRate, alert.currencyPair)}</Text>
        </div>
        <div className={styles.row}>
          <Text size={200} weight="semibold" className={fluentStyles.label}>Far Leg Rate</Text>
          <Text size={300} weight="semibold" className={fluentStyles.value}>{formatRate(confirmation.farLegRate, alert.currencyPair)}</Text>
        </div>
        <div className={styles.row}>
          <Text size={200} weight="semibold" className={fluentStyles.label}>Swap Points</Text>
          <Text size={300} weight="bold" className={fluentStyles.swapValue}>{formatSwapPoints(confirmation.swapPoints)}</Text>
        </div>
      </div>

      <Button appearance="secondary" size="large" onClick={onDone}>Done</Button>
    </Card>
  );
}
