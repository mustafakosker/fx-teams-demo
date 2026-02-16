import { useState, useEffect } from 'react';
import {
  ProgressBar,
  Text,
  makeStyles,
  tokens,
} from '@fluentui/react-components';
import styles from './CountdownTimer.module.css';

const useTimerStyles = makeStyles({
  ok: {
    '& [class*="bar"]': { backgroundColor: tokens.colorPaletteGreenForeground1 },
  },
  warn: {
    '& [class*="bar"]': { backgroundColor: tokens.colorPaletteYellowForeground1 },
  },
  danger: {
    '& [class*="bar"]': { backgroundColor: tokens.colorPaletteRedForeground1 },
  },
  labelOk: {
    color: tokens.colorPaletteGreenForeground1,
  },
  labelWarn: {
    color: tokens.colorPaletteYellowForeground1,
  },
  labelDanger: {
    color: tokens.colorPaletteRedForeground1,
  },
});

interface CountdownTimerProps {
  validUntil: string;
  onExpire: () => void;
}

export default function CountdownTimer({ validUntil, onExpire }: CountdownTimerProps) {
  const [remaining, setRemaining] = useState(15);
  const timerStyles = useTimerStyles();

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const end = new Date(validUntil).getTime();
      const diff = Math.max(0, (end - now) / 1000);
      setRemaining(diff);

      if (diff <= 0) {
        clearInterval(interval);
        onExpire();
      }
    }, 100);

    return () => clearInterval(interval);
  }, [validUntil, onExpire]);

  const pct = Math.max(0, (remaining / 15) * 100);
  const secs = Math.ceil(remaining);

  const barColorClass = secs > 10 ? timerStyles.ok : secs > 5 ? timerStyles.warn : timerStyles.danger;
  const labelColorClass = secs > 10 ? timerStyles.labelOk : secs > 5 ? timerStyles.labelWarn : timerStyles.labelDanger;

  return (
    <div className={styles.timer}>
      <ProgressBar
        value={pct / 100}
        thickness="large"
        className={barColorClass}
      />
      <Text size={200} weight="semibold" className={labelColorClass}>
        {secs > 0 ? `${secs}s remaining` : 'Expired'}
      </Text>
    </div>
  );
}
