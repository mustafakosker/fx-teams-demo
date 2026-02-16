import type { FxRollAlert } from '../../../types';
import { MoreHorizontalRegular } from '@fluentui/react-icons';
import { makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import { formatNotionalFull } from '../../../data/fxMockData';
import styles from './UpcomingTradeCard.module.css';

const useStyles = makeStyles({
  card: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderTopColor: tokens.colorNeutralStroke2,
    borderRightColor: tokens.colorNeutralStroke2,
    borderBottomColor: tokens.colorNeutralStroke2,
    borderLeftColor: tokens.colorNeutralStroke2,
    boxShadow: tokens.shadow2,
    ':hover': {
      boxShadow: tokens.shadow8,
    },
  },
  cardTitle: {
    color: tokens.colorNeutralForeground1,
  },
  menuIcon: {
    color: tokens.colorNeutralForeground3,
  },
  description: {
    color: tokens.colorNeutralForeground2,
  },
  swapLabel: {
    color: tokens.colorNeutralForeground1,
  },
  clientLabel: {
    color: tokens.colorNeutralForeground3,
  },
  dataTable: {
    backgroundColor: tokens.colorNeutralBackground3,
  },
  dataRow: {
    borderTopColor: tokens.colorNeutralStroke2,
  },
  dataLabel: {
    color: tokens.colorNeutralForeground2,
  },
  dataValue: {
    color: tokens.colorNeutralForeground1,
  },
  directionBuy: {
    backgroundColor: tokens.colorPaletteGreenBackground3,
    color: tokens.colorNeutralForegroundOnBrand,
  },
  directionSell: {
    backgroundColor: tokens.colorPaletteRedBackground3,
    color: tokens.colorNeutralForegroundOnBrand,
  },
  requestBtn: {
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundOnBrand,
    ':hover': {
      backgroundColor: tokens.colorBrandBackgroundHover,
    },
  },
});

function formatDateDisplay(dateStr: string): string {
  const d = new Date(dateStr);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()}`;
}

interface UpcomingTradeCardProps {
  alert: FxRollAlert;
  onRequestPrice: (alert: FxRollAlert) => void;
}

export default function UpcomingTradeCard({
  alert,
  onRequestPrice,
}: UpcomingTradeCardProps) {
  const f = useStyles();

  return (
    <div className={mergeClasses(styles.card, f.card)}>
      <div className={styles.cardHeader}>
        <span className={mergeClasses(styles.cardTitle, f.cardTitle)}>FX Roll Maturing</span>
        <span className={mergeClasses(styles.menuIcon, f.menuIcon)}>
          <MoreHorizontalRegular fontSize={18} />
        </span>
      </div>

      <div className={mergeClasses(styles.description, f.description)}>
        You have an FX Roll maturing on {formatDateDisplay(alert.farLeg.date)},
        re-invest for {alert.clientName.split(' | ')[1]}:
      </div>

      <div className={mergeClasses(styles.swapLabel, f.swapLabel)}>{alert.currencyPair} FX Swap</div>
      <div className={mergeClasses(styles.clientLabel, f.clientLabel)}>{alert.clientGroupId} | {alert.clientName.split(' | ')[1]}</div>

      <div className={mergeClasses(styles.dataTable, f.dataTable)}>
        <div className={mergeClasses(styles.dataRow, f.dataRow)}>
          <span className={mergeClasses(styles.dataLabel, f.dataLabel)}>Pair</span>
          <span className={mergeClasses(styles.dataValue, f.dataValue)}>{alert.currencyPair}</span>
        </div>
        <div className={mergeClasses(styles.dataRow, f.dataRow)}>
          <span className={mergeClasses(styles.dataLabel, f.dataLabel)}>Direction</span>
          <span className={mergeClasses(styles.dataValue, f.dataValue)}>
            <span className={mergeClasses(
              alert.farLeg.direction === 'Buy' ? styles.directionBuy : styles.directionSell,
              alert.farLeg.direction === 'Buy' ? f.directionBuy : f.directionSell,
            )}>
              {alert.farLeg.direction.toUpperCase()}
            </span>
          </span>
        </div>
        <div className={mergeClasses(styles.dataRow, f.dataRow)}>
          <span className={mergeClasses(styles.dataLabel, f.dataLabel)}>Near Leg</span>
          <span className={mergeClasses(styles.dataValue, f.dataValue)}>${formatNotionalFull(alert.nearLeg.amount)}</span>
        </div>
        <div className={mergeClasses(styles.dataRow, f.dataRow)}>
          <span className={mergeClasses(styles.dataLabel, f.dataLabel)}>Far Leg</span>
          <span className={mergeClasses(styles.dataValue, f.dataValue)}>${formatNotionalFull(alert.farLeg.amount)}</span>
        </div>
        <div className={mergeClasses(styles.dataRow, f.dataRow)}>
          <span className={mergeClasses(styles.dataLabel, f.dataLabel)}>Near Date</span>
          <span className={mergeClasses(styles.dataValue, f.dataValue)}>{formatDateDisplay(alert.nearLeg.date)}</span>
        </div>
        <div className={mergeClasses(styles.dataRow, f.dataRow)}>
          <span className={mergeClasses(styles.dataLabel, f.dataLabel)}>Far Date</span>
          <span className={mergeClasses(styles.dataValue, f.dataValue)}>{formatDateDisplay(alert.farLeg.date)}</span>
        </div>
      </div>

      <div className={styles.actions}>
        <button className={mergeClasses(styles.requestBtn, f.requestBtn)} onClick={() => onRequestPrice(alert)}>
          Request Price
        </button>
      </div>
    </div>
  );
}
