import type { FxRollAlert } from '../../../types';
import { makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import { formatNotionalFull } from '../../../data/fxMockData';
import styles from './NotificationHistoryCard.module.css';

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
  instrumentLabel: {
    color: tokens.colorNeutralForeground2,
  },
  statusLabel: {
    color: tokens.colorNeutralForeground3,
  },
  statusRow: {
    color: tokens.colorNeutralForeground1,
  },
  dotCompleted: {
    backgroundColor: tokens.colorPaletteGreenBackground3,
  },
  dotRejected: {
    backgroundColor: tokens.colorPaletteRedBackground3,
  },
  dotDismissed: {
    backgroundColor: tokens.colorPaletteYellowBackground3,
  },
  dotMissed: {
    backgroundColor: tokens.colorPaletteRedBackground3,
  },
  detailLabel: {
    color: tokens.colorNeutralForeground3,
  },
  detailValue: {
    color: tokens.colorNeutralForeground1,
  },
  viewTradeBtn: {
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

interface NotificationHistoryCardProps {
  alert: FxRollAlert;
  status: 'completed' | 'rejected' | 'dismissed' | 'missed';
  onViewTrade: () => void;
}

const statusLabels: Record<string, string> = {
  completed: 'Trade Completed',
  rejected: 'Trade Rejected',
  dismissed: 'Dismissed',
  missed: 'Missed',
};

const titleLabels: Record<string, string> = {
  completed: 'FX Roll Completed',
  rejected: 'FX Roll Rejected',
  dismissed: 'FX Roll Dismissed',
  missed: 'FX Roll Missed',
};

export default function NotificationHistoryCard({ alert, status, onViewTrade }: NotificationHistoryCardProps) {
  const f = useStyles();

  const dotFluentClass: Record<string, string> = {
    completed: f.dotCompleted,
    rejected: f.dotRejected,
    dismissed: f.dotDismissed,
    missed: f.dotMissed,
  };

  const dotCssClass: Record<string, string> = {
    completed: styles.dotCompleted,
    rejected: styles.dotRejected,
    dismissed: styles.dotDismissed,
    missed: styles.dotMissed,
  };

  return (
    <div className={mergeClasses(styles.card, f.card)}>
      <div className={mergeClasses(styles.cardTitle, f.cardTitle)}>{titleLabels[status]}</div>
      <div className={mergeClasses(styles.instrumentLabel, f.instrumentLabel)}>{alert.currencyPair} FX Swap</div>

      <div className={mergeClasses(styles.statusLabel, f.statusLabel)}>Status</div>
      <div className={mergeClasses(styles.statusRow, f.statusRow)}>
        <span className={mergeClasses(styles.statusDot, dotCssClass[status], dotFluentClass[status])} />
        <span>{statusLabels[status]}</span>
      </div>

      <div className={styles.detailsRow}>
        <div className={styles.detailItem}>
          <span className={mergeClasses(styles.detailLabel, f.detailLabel)}>Trade Date</span>
          <span className={mergeClasses(styles.detailValue, f.detailValue)}>{formatDateDisplay(alert.createdAt)}</span>
        </div>
        <div className={styles.detailItem}>
          <span className={mergeClasses(styles.detailLabel, f.detailLabel)}>Notional</span>
          <span className={mergeClasses(styles.detailValue, f.detailValue)}>${formatNotionalFull(alert.notional)}</span>
        </div>
      </div>

      <button className={mergeClasses(styles.viewTradeBtn, f.viewTradeBtn)} onClick={onViewTrade}>
        View Trade
      </button>
    </div>
  );
}
