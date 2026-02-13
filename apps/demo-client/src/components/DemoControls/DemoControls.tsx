import { useState, useEffect } from 'react';
import { useFxRoll } from '../../context/FxRollContext';
import { useTheme } from '../../context/ThemeContext';
import { SettingsIcon, CloseIcon } from '../shared/icons';
import styles from './DemoControls.module.css';

export default function DemoControls() {
  const [isOpen, setIsOpen] = useState(false);
  const { state, dispatch, triggerAlert } = useFxRoll();
  const { theme, toggleTheme } = useTheme();
  const { demoSettings } = state;

  // Keyboard shortcut: Ctrl+Shift+D
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'D') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  return (
    <>
      {/* Floating trigger button */}
      <button
        className={styles.trigger}
        onClick={() => setIsOpen(prev => !prev)}
        title="Demo Controls (Ctrl+Shift+D)"
      >
        <SettingsIcon size={16} />
      </button>

      {/* Panel */}
      {isOpen && (
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h3 className={styles.panelTitle}>Demo Controls</h3>
            <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
              <CloseIcon size={14} />
            </button>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Alert Frequency (min)</label>
            <div className={styles.rangeRow}>
              <input
                type="range"
                min={5}
                max={120}
                value={demoSettings.alertFrequencyMin}
                onChange={e => {
                  const val = Number(e.target.value);
                  dispatch({
                    type: 'UPDATE_DEMO_SETTINGS',
                    settings: {
                      alertFrequencyMin: val,
                      alertFrequencyMax: Math.max(val + 10, demoSettings.alertFrequencyMax),
                    },
                  });
                }}
                className={styles.range}
              />
              <span className={styles.rangeValue}>{demoSettings.alertFrequencyMin}s</span>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Alert Frequency (max)</label>
            <div className={styles.rangeRow}>
              <input
                type="range"
                min={10}
                max={180}
                value={demoSettings.alertFrequencyMax}
                onChange={e => {
                  const val = Number(e.target.value);
                  dispatch({
                    type: 'UPDATE_DEMO_SETTINGS',
                    settings: {
                      alertFrequencyMax: val,
                      alertFrequencyMin: Math.min(val - 10, demoSettings.alertFrequencyMin),
                    },
                  });
                }}
                className={styles.range}
              />
              <span className={styles.rangeValue}>{demoSettings.alertFrequencyMax}s</span>
            </div>
          </div>

          <div className={styles.buttonGroup}>
            <button
              className={`${styles.btn} ${demoSettings.isRunning ? styles.btnDanger : styles.btnPrimary}`}
              onClick={() => dispatch({
                type: 'UPDATE_DEMO_SETTINGS',
                settings: { isRunning: !demoSettings.isRunning },
              })}
            >
              {demoSettings.isRunning ? 'Pause Auto-Generate' : 'Resume Auto-Generate'}
            </button>

            <button className={`${styles.btn} ${styles.btnAccent}`} onClick={triggerAlert}>
              Trigger Alert Now
            </button>

            <button className={`${styles.btn} ${styles.btnOutline}`} onClick={() => dispatch({ type: 'RESET_STATE' })}>
              Reset Demo
            </button>

            <button className={`${styles.btn} ${styles.btnOutline}`} onClick={toggleTheme}>
              Switch to {theme === 'dark' ? 'Light' : 'Dark'} Theme
            </button>
          </div>

          <p className={styles.hint}>
            Alerts: {state.alerts.length} | Keyboard: Ctrl+Shift+D
          </p>
        </div>
      )}
    </>
  );
}
