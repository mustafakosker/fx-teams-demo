import { useState, useEffect } from 'react';
import styles from './CountdownTimer.module.css';

interface CountdownTimerProps {
  validUntil: string;
  onExpire: () => void;
}

export default function CountdownTimer({ validUntil, onExpire }: CountdownTimerProps) {
  const [remaining, setRemaining] = useState(15);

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
  const colorClass = secs > 10 ? styles.ok : secs > 5 ? styles.warn : styles.danger;

  return (
    <div className={styles.timer}>
      <div className={styles.barTrack}>
        <div
          className={`${styles.barFill} ${colorClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className={`${styles.label} ${colorClass}`}>
        {secs > 0 ? `${secs}s remaining` : 'Expired'}
      </span>
    </div>
  );
}
