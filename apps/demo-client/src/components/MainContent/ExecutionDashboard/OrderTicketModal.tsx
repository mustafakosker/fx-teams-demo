import { useState, useEffect, useRef, useCallback } from 'react';
import type { FxRollAlert } from '../../../types';
import { Spinner, makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import { DismissRegular, CheckmarkCircleRegular } from '@fluentui/react-icons';
import { useFxRoll } from '../../../context/FxRollContext';
import { formatNotional, formatRate, formatSwapPoints, formatNotionalFull } from '../../../data/fxMockData';
import styles from './OrderTicketModal.module.css';

const useStyles = makeStyles({
  modal: {
    backgroundColor: tokens.colorNeutralBackground1,
    boxShadow: tokens.shadow64,
  },
  modalTitle: {
    color: tokens.colorNeutralForeground1,
  },
  closeBtn: {
    color: tokens.colorNeutralForeground2,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      color: tokens.colorNeutralForeground1,
    },
  },
  loadingText: {
    color: tokens.colorNeutralForeground2,
  },
  instrumentLabel: {
    color: tokens.colorNeutralForeground1,
  },
  instrumentClose: {
    color: tokens.colorNeutralForeground3,
  },
  clientInfo: {
    color: tokens.colorNeutralForeground3,
  },
  editLink: {
    color: tokens.colorBrandForeground1,
  },
  priceLabel: {
    color: tokens.colorNeutralForeground2,
  },
  priceBoxInactive: {
    backgroundColor: tokens.colorNeutralBackground3,
  },
  priceBoxActive: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderTopColor: tokens.colorNeutralForeground1,
    borderRightColor: tokens.colorNeutralForeground1,
    borderBottomColor: tokens.colorNeutralForeground1,
    borderLeftColor: tokens.colorNeutralForeground1,
  },
  priceDirectionSell: {
    color: tokens.colorPaletteRedForeground1,
  },
  priceDirectionBuy: {
    color: tokens.colorPaletteGreenForeground1,
  },
  priceValue: {
    color: tokens.colorNeutralForeground1,
  },
  swapPoints: {
    color: tokens.colorNeutralForeground2,
  },
  swapPointsValue: {
    color: tokens.colorNeutralForeground1,
  },
  amountRow: {
    color: tokens.colorNeutralForeground2,
  },
  amountValue: {
    color: tokens.colorNeutralForeground1,
  },
  summaryText: {
    color: tokens.colorNeutralForeground1,
  },
  settlesText: {
    color: tokens.colorNeutralForeground2,
  },
  timerText: {
    color: tokens.colorNeutralForeground2,
  },
  timerValue: {
    color: tokens.colorNeutralForeground1,
  },
  timerExpired: {
    color: tokens.colorPaletteRedForeground1,
  },
  timerBar: {
    backgroundColor: tokens.colorNeutralBackground4,
  },
  timerBarOk: {
    backgroundColor: tokens.colorPaletteGreenForeground1,
  },
  timerBarWarn: {
    backgroundColor: tokens.colorPaletteYellowForeground1,
  },
  timerBarDanger: {
    backgroundColor: tokens.colorPaletteRedForeground1,
  },
  rejectBtn: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderTopColor: tokens.colorPaletteRedBorder2,
    borderRightColor: tokens.colorPaletteRedBorder2,
    borderBottomColor: tokens.colorPaletteRedBorder2,
    borderLeftColor: tokens.colorPaletteRedBorder2,
    color: tokens.colorPaletteRedForeground1,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  acceptBtn: {
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundOnBrand,
    ':hover': {
      backgroundColor: tokens.colorBrandBackgroundHover,
    },
  },
  refreshBtn: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderTopColor: tokens.colorNeutralStroke1,
    borderRightColor: tokens.colorNeutralStroke1,
    borderBottomColor: tokens.colorNeutralStroke1,
    borderLeftColor: tokens.colorNeutralStroke1,
    color: tokens.colorNeutralForeground1,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
    },
  },
  completeIcon: {
    color: tokens.colorPaletteGreenForeground1,
  },
  completeTitle: {
    color: tokens.colorNeutralForeground1,
  },
  completeDesc: {
    color: tokens.colorNeutralForeground2,
  },
  completeEmail: {
    color: tokens.colorNeutralForeground3,
  },
});

type ModalStep = 'loading' | 'pricing' | 'processing' | 'complete';

function formatDateDisplay(dateStr: string): string {
  const d = new Date(dateStr);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${d.getDate()} ${months[d.getMonth()]}, ${d.getFullYear()}`;
}

interface OrderTicketModalProps {
  alert: FxRollAlert;
  onClose: () => void;
  onComplete: () => void;
}

export default function OrderTicketModal({ alert, onClose, onComplete }: OrderTicketModalProps) {
  const { state, requestPrice, acceptPrice, rejectPrice } = useFxRoll();
  const f = useStyles();
  const [step, setStep] = useState<ModalStep>('loading');
  const [countdown, setCountdown] = useState(15);
  const [displaySellPrice, setDisplaySellPrice] = useState(0);
  const [displayBuyPrice, setDisplayBuyPrice] = useState(0);
  const [displaySwapPoints, setDisplaySwapPoints] = useState(0);
  const tickIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const countdownIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasRequestedRef = useRef(false);

  // Request price on mount
  useEffect(() => {
    if (!hasRequestedRef.current) {
      hasRequestedRef.current = true;
      requestPrice(alert.id);
    }
  }, [alert.id, requestPrice]);

  // Watch for price arriving from context
  useEffect(() => {
    if (state.currentPrice && state.currentPrice.alertId === alert.id && step === 'loading') {
      setDisplaySellPrice(state.currentPrice.nearLegRate);
      setDisplayBuyPrice(state.currentPrice.farLegRate);
      setDisplaySwapPoints(state.currentPrice.swapPoints);
      setCountdown(15);
      setStep('pricing');
    }
  }, [state.currentPrice, alert.id, step]);

  // Watch for confirmation arriving from context
  useEffect(() => {
    if (state.currentConfirmation && state.currentConfirmation.alertId === alert.id && step === 'processing') {
      setStep('complete');
    }
  }, [state.currentConfirmation, alert.id, step]);

  // Countdown timer
  useEffect(() => {
    if (step !== 'pricing') return;

    countdownIntervalRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (countdownIntervalRef.current) clearInterval(countdownIntervalRef.current);
    };
  }, [step]);

  // Price ticking effect
  useEffect(() => {
    if (step !== 'pricing' || countdown <= 0) {
      if (tickIntervalRef.current) clearInterval(tickIntervalRef.current);
      return;
    }

    const isJpy = alert.currencyPair.includes('JPY');
    const tickAmount = isJpy ? 0.01 : 0.0001;

    tickIntervalRef.current = setInterval(() => {
      setDisplaySellPrice(prev => {
        const delta = (Math.random() - 0.5) * 2 * tickAmount;
        return Math.round((prev + delta) * (isJpy ? 100 : 10000)) / (isJpy ? 100 : 10000);
      });
      setDisplayBuyPrice(prev => {
        const delta = (Math.random() - 0.5) * 2 * tickAmount;
        return Math.round((prev + delta) * (isJpy ? 100 : 10000)) / (isJpy ? 100 : 10000);
      });
      setDisplaySwapPoints(prev => {
        const delta = (Math.random() - 0.5) * 0.1;
        return Math.round((prev + delta) * 100) / 100;
      });
    }, 2000 + Math.random() * 1000);

    return () => {
      if (tickIntervalRef.current) clearInterval(tickIntervalRef.current);
    };
  }, [step, countdown, alert.currencyPair]);

  const handleRefreshPrice = useCallback(() => {
    setStep('loading');
    setCountdown(15);
    hasRequestedRef.current = false;
    requestPrice(alert.id);
  }, [requestPrice, alert.id]);

  const handleAccept = useCallback(() => {
    setStep('processing');
    acceptPrice(alert.id);
  }, [acceptPrice, alert.id]);

  const handleReject = useCallback(() => {
    rejectPrice(alert.id);
    onClose();
  }, [rejectPrice, alert.id, onClose]);

  const handleOverlayClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  }, [onClose]);

  const isBuyActive = alert.farLeg.direction === 'Buy';

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={mergeClasses(styles.modal, f.modal)}>
        <div className={styles.modalHeader}>
          <span className={mergeClasses(styles.modalTitle, f.modalTitle)}>Order Ticket</span>
          <button className={mergeClasses(styles.closeBtn, f.closeBtn)} onClick={step === 'complete' ? onComplete : onClose}>
            <DismissRegular fontSize={18} />
          </button>
        </div>

        <div className={styles.modalBody}>
          {/* Loading step */}
          {step === 'loading' && (
            <div className={styles.loadingContainer}>
              <Spinner size="medium" />
              <span className={mergeClasses(styles.loadingText, f.loadingText)}>Fetching price...</span>
            </div>
          )}

          {/* Pricing step */}
          {step === 'pricing' && (
            <>
              <div className={styles.instrumentRow}>
                <span className={mergeClasses(styles.instrumentLabel, f.instrumentLabel)}>{alert.currencyPair} FX Swap</span>
                <span className={mergeClasses(styles.instrumentClose, f.instrumentClose)}>&times;</span>
              </div>
              <div className={styles.clientRow}>
                <span className={mergeClasses(styles.clientInfo, f.clientInfo)}>{alert.clientGroupId} | {alert.clientName.split(' | ')[1]}</span>
                <span className={mergeClasses(styles.editLink, f.editLink)}>EDIT</span>
              </div>

              <div className={mergeClasses(styles.priceLabel, f.priceLabel)}>Price</div>
              <div className={styles.priceRow}>
                <div className={mergeClasses(
                  styles.priceBox,
                  !isBuyActive ? mergeClasses(styles.priceBoxActive, f.priceBoxActive) : mergeClasses(styles.priceBoxInactive, f.priceBoxInactive),
                )}>
                  <div className={mergeClasses(styles.priceDirection, styles.priceDirectionSell, f.priceDirectionSell)}>SELL</div>
                  <div className={mergeClasses(styles.priceValue, f.priceValue)}>{formatRate(displaySellPrice, alert.currencyPair)}</div>
                </div>
                <div className={mergeClasses(
                  styles.priceBox,
                  isBuyActive ? mergeClasses(styles.priceBoxActive, f.priceBoxActive) : mergeClasses(styles.priceBoxInactive, f.priceBoxInactive),
                )}>
                  <div className={mergeClasses(styles.priceDirection, styles.priceDirectionBuy, f.priceDirectionBuy)}>BUY</div>
                  <div className={mergeClasses(styles.priceValue, f.priceValue)}>{formatRate(displayBuyPrice, alert.currencyPair)}</div>
                </div>
              </div>

              <div className={mergeClasses(styles.swapPoints, f.swapPoints)}>
                Swap Points: <span className={mergeClasses(styles.swapPointsValue, f.swapPointsValue)}>{formatSwapPoints(displaySwapPoints)}</span>
              </div>

              <div className={mergeClasses(styles.amountRow, f.amountRow)}>
                Amount: <span className={mergeClasses(styles.amountValue, f.amountValue)}>${formatNotionalFull(alert.notional)}</span>
              </div>

              <div className={mergeClasses(styles.summaryText, f.summaryText)}>
                {alert.farLeg.direction.toUpperCase()} ${formatNotional(alert.notional)} of {alert.currencyPair} at{' '}
                {formatRate(isBuyActive ? displayBuyPrice : displaySellPrice, alert.currencyPair)}
              </div>
              <div className={mergeClasses(styles.settlesText, f.settlesText)}>
                Settles on {formatDateDisplay(alert.farLeg.date)} (T+2)
              </div>

              <div className={styles.timerContainer}>
                {countdown > 0 ? (
                  <>
                    <div className={mergeClasses(styles.timerText, f.timerText)}>
                      Price valid for: <span className={mergeClasses(styles.timerValue, f.timerValue)}>{countdown}s</span>
                    </div>
                    <div className={mergeClasses(styles.timerBar, f.timerBar)}>
                      <div
                        className={mergeClasses(
                          styles.timerBarFill,
                          countdown > 10 ? f.timerBarOk : countdown > 5 ? f.timerBarWarn : f.timerBarDanger,
                        )}
                        style={{ width: `${(countdown / 15) * 100}%` }}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className={mergeClasses(styles.timerText, f.timerExpired)}>
                      Price expired
                    </div>
                    <div className={mergeClasses(styles.timerBar, f.timerBar)}>
                      <div
                        className={mergeClasses(styles.timerBarFill, f.timerBarDanger)}
                        style={{ width: '0%' }}
                      />
                    </div>
                  </>
                )}
              </div>

              {countdown > 0 ? (
                <div className={styles.modalActions}>
                  <button className={mergeClasses(styles.rejectBtn, f.rejectBtn)} onClick={handleReject}>Reject</button>
                  <button className={mergeClasses(styles.acceptBtn, f.acceptBtn)} onClick={handleAccept}>Accept</button>
                </div>
              ) : (
                <div className={styles.modalActions}>
                  <button className={mergeClasses(styles.refreshBtn, f.refreshBtn)} onClick={handleRefreshPrice}>Refresh Price</button>
                </div>
              )}
            </>
          )}

          {/* Processing step */}
          {step === 'processing' && (
            <div className={styles.loadingContainer}>
              <Spinner size="medium" />
              <span className={mergeClasses(styles.loadingText, f.loadingText)}>Processing trade...</span>
            </div>
          )}

          {/* Complete step */}
          {step === 'complete' && (
            <div className={styles.completeContainer}>
              <span className={mergeClasses(styles.completeIcon, f.completeIcon)}>
                <CheckmarkCircleRegular fontSize={64} />
              </span>
              <div className={mergeClasses(styles.completeTitle, f.completeTitle)}>Order Complete!</div>
              <div className={mergeClasses(styles.completeDesc, f.completeDesc)}>
                You bought ${formatNotional(alert.notional)} of {alert.currencyPair} FX Swap
                at {formatRate(
                  isBuyActive ? displayBuyPrice : displaySellPrice,
                  alert.currencyPair
                )}.
              </div>
              <div className={mergeClasses(styles.completeEmail, f.completeEmail)}>
                An official trade confirmation will be emailed to you.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
