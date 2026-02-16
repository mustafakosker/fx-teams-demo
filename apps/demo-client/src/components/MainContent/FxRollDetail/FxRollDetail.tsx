import {
  Card,
  Button,
  Spinner,
  Badge,
  Text,
  MessageBar,
  MessageBarBody,
  MessageBarTitle,
  makeStyles,
  tokens,
  mergeClasses,
} from '@fluentui/react-components';
import { useFxRoll } from '../../../context/FxRollContext';
import { formatNotionalFull, formatRelativeTime } from '../../../data/fxMockData';
import { FxRollIcon } from '../../shared/icons';
import FxRollEmpty from '../FxRollEmpty/FxRollEmpty';
import PricingPanel from '../PricingPanel/PricingPanel';
import TradeConfirmation from '../TradeConfirmation/TradeConfirmation';
import styles from './FxRollDetail.module.css';

const useFluentStyles = makeStyles({
  card: {
    borderLeftWidth: '4px',
    borderLeftStyle: 'solid',
    borderLeftColor: tokens.colorBrandBackground,
  },
  fieldLabel: {
    color: tokens.colorNeutralForeground3,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  fieldValue: {
    color: tokens.colorNeutralForeground1,
  },
  buy: {
    color: tokens.colorPaletteGreenForeground1,
    fontWeight: tokens.fontWeightSemibold,
  },
  sell: {
    color: tokens.colorPaletteRedForeground1,
    fontWeight: tokens.fontWeightSemibold,
  },
  loading: {
    color: tokens.colorBrandForeground1,
  },
});

const statusColorMap: Record<string, 'informative' | 'subtle' | 'warning' | 'success' | 'danger'> = {
  new: 'informative',
  viewed: 'subtle',
  priced: 'warning',
  accepted: 'success',
  rejected: 'danger',
  expired: 'subtle',
};

export default function FxRollDetail() {
  const { state, dispatch, requestPrice } = useFxRoll();
  const alert = state.alerts.find(a => a.id === state.selectedAlertId);
  const fluentStyles = useFluentStyles();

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
        <Badge appearance="filled" color={statusColorMap[alert.status] ?? 'subtle'}>
          {alert.status.toUpperCase()}
        </Badge>
      </header>

      {/* Scrollable content */}
      <div className={styles.content}>
        {/* Alert Card */}
        <Card className={mergeClasses(styles.card, fluentStyles.card)}>
          <div className={styles.cardHeader}>
            <Text size={500} weight="bold">{alert.currencyPair}</Text>
            <Text size={200} className={styles.cardSubtitle}>FX Roll</Text>
          </div>

          <div className={styles.fieldGrid}>
            <div className={styles.field}>
              <Text size={200} weight="semibold" className={fluentStyles.fieldLabel}>Client</Text>
              <Text size={300} weight="medium" className={fluentStyles.fieldValue}>{alert.clientName}</Text>
            </div>
            <div className={styles.field}>
              <Text size={200} weight="semibold" className={fluentStyles.fieldLabel}>Currency Pair</Text>
              <Text size={300} weight="medium" className={fluentStyles.fieldValue}>{alert.currencyPair}</Text>
            </div>
            <div className={styles.field}>
              <Text size={200} weight="semibold" className={fluentStyles.fieldLabel}>Dealt Currency</Text>
              <Text size={300} weight="medium" className={fluentStyles.fieldValue}>{alert.dealtCurrency}</Text>
            </div>
            <div className={styles.field}>
              <Text size={200} weight="semibold" className={fluentStyles.fieldLabel}>Notional</Text>
              <Text size={300} weight="medium" className={fluentStyles.fieldValue}>{formatNotionalFull(alert.notional)} {alert.dealtCurrency}</Text>
            </div>

            <div className={styles.divider} />

            <div className={styles.field}>
              <Text size={200} weight="semibold" className={fluentStyles.fieldLabel}>Near Leg Date</Text>
              <Text size={300} weight="medium" className={fluentStyles.fieldValue}>{alert.nearLeg.date} ({alert.nearLeg.tenor})</Text>
            </div>
            <div className={styles.field}>
              <Text size={200} weight="semibold" className={fluentStyles.fieldLabel}>Near Leg Amount</Text>
              <Text size={300} weight="medium" className={fluentStyles.fieldValue}>
                <span className={alert.nearLeg.direction === 'Buy' ? fluentStyles.buy : fluentStyles.sell}>
                  {alert.nearLeg.direction}
                </span> {formatNotionalFull(alert.nearLeg.amount)} {alert.dealtCurrency}
              </Text>
            </div>

            <div className={styles.divider} />

            <div className={styles.field}>
              <Text size={200} weight="semibold" className={fluentStyles.fieldLabel}>Far Leg Date</Text>
              <Text size={300} weight="medium" className={fluentStyles.fieldValue}>{alert.farLeg.date} ({alert.farLeg.tenor})</Text>
            </div>
            <div className={styles.field}>
              <Text size={200} weight="semibold" className={fluentStyles.fieldLabel}>Far Leg Amount</Text>
              <Text size={300} weight="medium" className={fluentStyles.fieldValue}>
                <span className={alert.farLeg.direction === 'Buy' ? fluentStyles.buy : fluentStyles.sell}>
                  {alert.farLeg.direction}
                </span> {formatNotionalFull(alert.farLeg.amount)} {alert.dealtCurrency}
              </Text>
            </div>
            <div className={styles.field}>
              <Text size={200} weight="semibold" className={fluentStyles.fieldLabel}>Far Leg Direction</Text>
              <Text size={300} weight="medium" className={mergeClasses(fluentStyles.fieldValue, alert.farLeg.direction === 'Buy' ? fluentStyles.buy : fluentStyles.sell)}>
                {alert.farLeg.direction}
              </Text>
            </div>
          </div>
        </Card>

        {/* Trading Area */}
        <div className={styles.tradingArea}>
          {(tradingStage === 'detail' || tradingStage === 'rejected') && alert.status !== 'accepted' && (
            <div className={styles.actions}>
              {tradingStage === 'rejected' && (
                <MessageBar intent="warning">
                  <MessageBarBody>Price was rejected. You can request a new price.</MessageBarBody>
                </MessageBar>
              )}
              {alert.status === 'expired' && (
                <MessageBar intent="warning">
                  <MessageBarBody>Previous price expired. Request a new price.</MessageBarBody>
                </MessageBar>
              )}
              <Button
                appearance="primary"
                size="large"
                onClick={() => requestPrice(alert.id)}
              >
                Request Price
              </Button>
            </div>
          )}

          {tradingStage === 'detail' && alert.status === 'accepted' && (
            <MessageBar intent="success">
              <MessageBarBody>
                <MessageBarTitle>Trade Completed</MessageBarTitle>
                This FX Roll has been successfully executed.
              </MessageBarBody>
            </MessageBar>
          )}

          {tradingStage === 'requesting' && (
            <div className={mergeClasses(styles.loading, fluentStyles.loading)}>
              <Spinner size="medium" />
              <span>Requesting price...</span>
            </div>
          )}

          {tradingStage === 'priced' && currentPrice && (
            <PricingPanel price={currentPrice} alert={alert} />
          )}

          {tradingStage === 'accepting' && (
            <div className={mergeClasses(styles.loading, fluentStyles.loading)}>
              <Spinner size="medium" />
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
