import { useState, useEffect } from 'react';
import type { SliderOnChangeData } from '@fluentui/react-components';
import { Button, Slider, Label, Text, makeStyles, tokens, mergeClasses } from '@fluentui/react-components';
import { useFxRoll } from '../../context/FxRollContext';
import { useTheme } from '../../context/ThemeContext';
import { SettingsIcon, CloseIcon } from '../shared/icons';
import styles from './DemoControls.module.css';

const useStyles = makeStyles({
  trigger: {
    backgroundColor: tokens.colorNeutralBackground3,
    borderTopColor: tokens.colorNeutralStroke1,
    borderRightColor: tokens.colorNeutralStroke1,
    borderBottomColor: tokens.colorNeutralStroke1,
    borderLeftColor: tokens.colorNeutralStroke1,
    borderTopWidth: '1px',
    borderRightWidth: '1px',
    borderBottomWidth: '1px',
    borderLeftWidth: '1px',
    borderTopStyle: 'solid',
    borderRightStyle: 'solid',
    borderBottomStyle: 'solid',
    borderLeftStyle: 'solid',
    color: tokens.colorNeutralForeground2,
    boxShadow: tokens.shadow8,
    ':hover': {
      backgroundColor: tokens.colorNeutralBackground1Hover,
      color: tokens.colorNeutralForeground1,
    },
  },
  panel: {
    backgroundColor: tokens.colorNeutralBackground1,
    borderTopColor: tokens.colorNeutralStroke1,
    borderRightColor: tokens.colorNeutralStroke1,
    borderBottomColor: tokens.colorNeutralStroke1,
    borderLeftColor: tokens.colorNeutralStroke1,
    boxShadow: tokens.shadow16,
  },
  panelTitle: {
    color: tokens.colorNeutralForeground1,
  },
  hint: {
    color: tokens.colorNeutralForeground3,
  },
  rangeValue: {
    color: tokens.colorNeutralForeground1,
  },
  slider: {
    flexGrow: 1,
  },
});

export default function DemoControls() {
  const [isOpen, setIsOpen] = useState(false);
  const { state, dispatch, triggerAlert } = useFxRoll();
  const { theme, toggleTheme } = useTheme();
  const { demoSettings } = state;
  const fluentStyles = useStyles();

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
        className={mergeClasses(styles.trigger, fluentStyles.trigger)}
        onClick={() => setIsOpen(prev => !prev)}
        title="Demo Controls (Ctrl+Shift+D)"
      >
        <SettingsIcon size={16} />
      </button>

      {/* Panel */}
      {isOpen && (
        <div className={mergeClasses(styles.panel, fluentStyles.panel)}>
          <div className={styles.panelHeader}>
            <Text className={fluentStyles.panelTitle} weight="bold" size={400}>
              Demo Controls
            </Text>
            <Button
              appearance="subtle"
              size="small"
              icon={<CloseIcon size={14} />}
              onClick={() => setIsOpen(false)}
            />
          </div>

          <div className={styles.field}>
            <Label size="small" weight="semibold">Alert Frequency (min)</Label>
            <div className={styles.rangeRow}>
              <Slider
                className={fluentStyles.slider}
                min={5}
                max={120}
                value={demoSettings.alertFrequencyMin}
                onChange={(_ev: React.ChangeEvent<HTMLInputElement>, data: SliderOnChangeData) => {
                  const val = data.value;
                  dispatch({
                    type: 'UPDATE_DEMO_SETTINGS',
                    settings: {
                      alertFrequencyMin: val,
                      alertFrequencyMax: Math.max(val + 10, demoSettings.alertFrequencyMax),
                    },
                  });
                }}
              />
              <Text className={mergeClasses(styles.rangeValue, fluentStyles.rangeValue)} weight="semibold" size={200}>
                {demoSettings.alertFrequencyMin}s
              </Text>
            </div>
          </div>

          <div className={styles.field}>
            <Label size="small" weight="semibold">Alert Frequency (max)</Label>
            <div className={styles.rangeRow}>
              <Slider
                className={fluentStyles.slider}
                min={10}
                max={180}
                value={demoSettings.alertFrequencyMax}
                onChange={(_ev: React.ChangeEvent<HTMLInputElement>, data: SliderOnChangeData) => {
                  const val = data.value;
                  dispatch({
                    type: 'UPDATE_DEMO_SETTINGS',
                    settings: {
                      alertFrequencyMax: val,
                      alertFrequencyMin: Math.min(val - 10, demoSettings.alertFrequencyMin),
                    },
                  });
                }}
              />
              <Text className={mergeClasses(styles.rangeValue, fluentStyles.rangeValue)} weight="semibold" size={200}>
                {demoSettings.alertFrequencyMax}s
              </Text>
            </div>
          </div>

          <div className={styles.buttonGroup}>
            <Button
              appearance={demoSettings.isRunning ? 'outline' : 'primary'}
              onClick={() => dispatch({
                type: 'UPDATE_DEMO_SETTINGS',
                settings: { isRunning: !demoSettings.isRunning },
              })}
            >
              {demoSettings.isRunning ? 'Pause Auto-Generate' : 'Resume Auto-Generate'}
            </Button>

            <Button appearance="primary" onClick={triggerAlert}>
              Trigger Alert Now
            </Button>

            <Button appearance="outline" onClick={() => dispatch({ type: 'RESET_STATE' })}>
              Reset Demo
            </Button>

            <Button appearance="outline" onClick={toggleTheme}>
              Switch to {theme === 'dark' ? 'Light' : 'Dark'} Theme
            </Button>
          </div>

          <Text className={mergeClasses(styles.hint, fluentStyles.hint)} size={100} align="center">
            Alerts: {state.alerts.length} | Keyboard: Ctrl+Shift+D
          </Text>
        </div>
      )}
    </>
  );
}
