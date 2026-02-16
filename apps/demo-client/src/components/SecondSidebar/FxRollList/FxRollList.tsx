import { Text, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { useFxRoll } from '../../../context/FxRollContext';
import { formatNotional, formatRelativeTime } from '../../../data/fxMockData';
import Badge from '../../shared/Badge/Badge';
import styles from './FxRollList.module.css';

const useStyles = makeStyles({
  itemHover: {
    ':hover': {
      backgroundColor: tokens.colorSubtleBackgroundHover,
    },
  },
  selected: {
    backgroundColor: tokens.colorSubtleBackgroundSelected,
    borderLeftColor: tokens.colorBrandForeground1,
  },
  unread: {
    backgroundColor: tokens.colorSubtleBackgroundLightAlphaHover,
  },
  pair: {
    color: tokens.colorNeutralForeground1,
  },
  pairUnread: {
    color: tokens.colorBrandForeground1,
  },
  time: {
    color: tokens.colorNeutralForeground3,
  },
  client: {
    color: tokens.colorNeutralForeground2,
  },
  summary: {
    color: tokens.colorNeutralForeground3,
  },
  emptyText: {
    color: tokens.colorNeutralForeground2,
  },
  emptyHint: {
    color: tokens.colorNeutralForeground3,
  },
  statusNew: {
    backgroundColor: tokens.colorPaletteBlueForeground2,
  },
  statusViewed: {
    backgroundColor: tokens.colorNeutralForeground3,
  },
  statusPriced: {
    backgroundColor: tokens.colorPaletteYellowForeground1,
  },
  statusAccepted: {
    backgroundColor: tokens.colorPaletteGreenForeground1,
  },
  statusRejected: {
    backgroundColor: tokens.colorPaletteRedForeground1,
  },
  statusExpired: {
    backgroundColor: tokens.colorNeutralForeground4,
  },
});

const statusStyleMap: Record<string, keyof ReturnType<typeof useStyles>> = {
  new: 'statusNew',
  viewed: 'statusViewed',
  priced: 'statusPriced',
  accepted: 'statusAccepted',
  rejected: 'statusRejected',
  expired: 'statusExpired',
};

export default function FxRollList() {
  const { state, dispatch } = useFxRoll();
  const fluentStyles = useStyles();

  // Only show non-actioned alerts
  const activeAlerts = state.alerts.filter(a =>
    a.status !== 'accepted' && a.status !== 'rejected' && a.status !== 'dismissed'
  );

  if (activeAlerts.length === 0) {
    return (
      <div className={styles.empty}>
        <Text className={mergeClasses(styles.emptyText, fluentStyles.emptyText)}>
          No FX Roll alerts yet.
        </Text>
        <Text className={mergeClasses(styles.emptyHint, fluentStyles.emptyHint)} size={200}>
          Alerts will appear here automatically.
        </Text>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {activeAlerts.map(alert => {
        const isSelected = state.selectedAlertId === alert.id;
        const isUnread = !alert.isRead;
        const statusKey = statusStyleMap[alert.status];

        return (
          <button
            key={alert.id}
            className={mergeClasses(
              styles.item,
              fluentStyles.itemHover,
              isSelected && mergeClasses(styles.selected, fluentStyles.selected),
              isUnread && mergeClasses(styles.unread, fluentStyles.unread),
            )}
            onClick={() => dispatch({ type: 'SELECT_ALERT', alertId: alert.id })}
          >
            <span
              className={mergeClasses(
                styles.statusDot,
                statusKey ? fluentStyles[statusKey] : undefined,
              )}
            />
            <div className={styles.textBlock}>
              <div className={styles.topRow}>
                <Text
                  className={mergeClasses(
                    styles.pair,
                    isUnread ? fluentStyles.pairUnread : fluentStyles.pair,
                  )}
                  weight="semibold"
                >
                  {alert.currencyPair}
                </Text>
                <Text className={mergeClasses(styles.time, fluentStyles.time)} size={100}>
                  {formatRelativeTime(alert.createdAt)}
                </Text>
              </div>
              <div className={styles.middleRow}>
                <Text className={mergeClasses(styles.client, fluentStyles.client)} size={200}>
                  {alert.clientGroupId}
                </Text>
                {isUnread && <Badge count={1} />}
              </div>
              <Text
                className={mergeClasses(styles.summary, fluentStyles.summary)}
                truncate
                wrap={false}
                size={200}
              >
                {alert.nearLeg.direction} {formatNotional(alert.notional)} {alert.dealtCurrency} | {alert.nearLeg.tenor}/{alert.farLeg.tenor}
              </Text>
            </div>
          </button>
        );
      })}
    </div>
  );
}
