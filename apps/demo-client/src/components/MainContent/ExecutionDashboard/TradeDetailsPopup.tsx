import type { FxRollAlert, TradeConfirmation } from '../../../types';
import { DismissRegular } from '@fluentui/react-icons';
import { makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import { formatNotionalFull, formatRate } from '../../../data/fxMockData';
import styles from './TradeDetailsPopup.module.css';

const useStyles = makeStyles({
  popup: {
    backgroundColor: tokens.colorNeutralBackground1,
    boxShadow: tokens.shadow64,
  },
  popupTitle: {
    color: tokens.colorNeutralForeground1,
  },
  closeBtn: {
    color: tokens.colorNeutralForeground2,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      color: tokens.colorNeutralForeground1,
    },
  },
  statusLabel: {
    color: tokens.colorNeutralForeground3,
  },
  statusRow: {
    color: tokens.colorNeutralForeground1,
  },
  statusDot: {
    backgroundColor: tokens.colorPaletteGreenBackground3,
  },
  detailLabel: {
    color: tokens.colorNeutralForeground3,
  },
  detailValue: {
    color: tokens.colorNeutralForeground1,
  },
  tradeSummary: {
    color: tokens.colorNeutralForeground1,
    backgroundColor: tokens.colorNeutralBackground3,
  },
  viewDetailsBtn: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderTopColor: tokens.colorNeutralStroke1,
    borderRightColor: tokens.colorNeutralStroke1,
    borderBottomColor: tokens.colorNeutralStroke1,
    borderLeftColor: tokens.colorNeutralStroke1,
    color: tokens.colorNeutralForeground2,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
});

function formatDateDisplay(dateStr: string): string {
  const d = new Date(dateStr);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()}`;
}

interface TradeDetailsPopupProps {
  alert: FxRollAlert;
  confirmation: TradeConfirmation | null;
  onClose: () => void;
}

export default function TradeDetailsPopup({ alert, confirmation, onClose }: TradeDetailsPopupProps) {
  const f = useStyles();

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const executedDate = confirmation
    ? formatDateDisplay(confirmation.executedAt)
    : formatDateDisplay(alert.createdAt);

  const rate = confirmation
    ? formatRate(confirmation.farLegRate, alert.currencyPair)
    : '---';

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={mergeClasses(styles.popup, f.popup)}>
        <div className={styles.popupHeader}>
          <span className={mergeClasses(styles.popupTitle, f.popupTitle)}>Trade Details</span>
          <button className={mergeClasses(styles.closeBtn, f.closeBtn)} onClick={onClose}>
            <DismissRegular fontSize={18} />
          </button>
        </div>

        <div className={styles.popupBody}>
          <div className={mergeClasses(styles.statusLabel, f.statusLabel)}>Status</div>
          <div className={mergeClasses(styles.statusRow, f.statusRow)}>
            <span className={mergeClasses(styles.statusDot, f.statusDot)} />
            <span>Trade Completed on {executedDate}</span>
          </div>

          <div className={styles.detailsGrid}>
            <div className={styles.detailItem}>
              <span className={mergeClasses(styles.detailLabel, f.detailLabel)}>FX Swap</span>
              <span className={mergeClasses(styles.detailValue, f.detailValue)}>{confirmation?.dealRef ?? '---'}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={mergeClasses(styles.detailLabel, f.detailLabel)}>Settlement</span>
              <span className={mergeClasses(styles.detailValue, f.detailValue)}>{formatDateDisplay(alert.farLeg.date)}</span>
            </div>
            <div className={styles.detailItem}>
              <span className={mergeClasses(styles.detailLabel, f.detailLabel)}>Account</span>
              <span className={mergeClasses(styles.detailValue, f.detailValue)}>{alert.clientGroupId}</span>
            </div>
          </div>

          <div className={mergeClasses(styles.tradeSummary, f.tradeSummary)}>
            {alert.farLeg.direction.toUpperCase()} ${formatNotionalFull(alert.notional)} at {rate}
          </div>

          <button className={mergeClasses(styles.viewDetailsBtn, f.viewDetailsBtn)} onClick={onClose}>
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
