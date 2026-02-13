import { createContext, useContext, useReducer, useEffect, useRef, useCallback, type ReactNode } from 'react';
import type { FxRollAlert, FxSwapPrice, TradeConfirmation, ToastNotification, TradingStage, DemoSettings } from '../types';
import { generateFxRollAlert, generateFxSwapPrice, generateTradeConfirmation, generateToastNotification, resetCounters } from '../data/fxMockData';

// ─── State ───────────────────────────────────────────────────────

interface FxRollState {
  alerts: FxRollAlert[];
  selectedAlertId: string | null;
  tradingStage: TradingStage;
  currentPrice: FxSwapPrice | null;
  currentConfirmation: TradeConfirmation | null;
  notifications: ToastNotification[];
  demoSettings: DemoSettings;
  unreadCount: number;
}

const initialState: FxRollState = {
  alerts: [],
  selectedAlertId: null,
  tradingStage: 'detail',
  currentPrice: null,
  currentConfirmation: null,
  notifications: [],
  demoSettings: {
    alertFrequencyMin: 30,
    alertFrequencyMax: 60,
    isRunning: true,
  },
  unreadCount: 0,
};

// ─── Actions ─────────────────────────────────────────────────────

type FxRollAction =
  | { type: 'ADD_ALERT'; alert: FxRollAlert; notification: ToastNotification }
  | { type: 'SELECT_ALERT'; alertId: string }
  | { type: 'MARK_READ'; alertId: string }
  | { type: 'SET_TRADING_STAGE'; stage: TradingStage }
  | { type: 'SET_PRICE'; price: FxSwapPrice }
  | { type: 'SET_CONFIRMATION'; confirmation: TradeConfirmation }
  | { type: 'PRICE_EXPIRED'; alertId: string }
  | { type: 'REJECT_PRICE'; alertId: string }
  | { type: 'ADD_NOTIFICATION'; notification: ToastNotification }
  | { type: 'DISMISS_NOTIFICATION'; notificationId: string }
  | { type: 'UPDATE_DEMO_SETTINGS'; settings: Partial<DemoSettings> }
  | { type: 'RESET_STATE' };

// ─── Reducer ─────────────────────────────────────────────────────

function computeUnread(alerts: FxRollAlert[]): number {
  return alerts.filter(a => !a.isRead).length;
}

function fxRollReducer(state: FxRollState, action: FxRollAction): FxRollState {
  switch (action.type) {
    case 'ADD_ALERT': {
      const alerts = [action.alert, ...state.alerts];
      return {
        ...state,
        alerts,
        notifications: [...state.notifications, action.notification],
        unreadCount: computeUnread(alerts),
      };
    }
    case 'SELECT_ALERT': {
      const alerts = state.alerts.map(a =>
        a.id === action.alertId ? { ...a, isRead: true, status: a.status === 'new' ? 'viewed' as const : a.status } : a
      );
      return {
        ...state,
        alerts,
        selectedAlertId: action.alertId,
        tradingStage: 'detail',
        currentPrice: null,
        currentConfirmation: null,
        unreadCount: computeUnread(alerts),
      };
    }
    case 'MARK_READ': {
      const alerts = state.alerts.map(a =>
        a.id === action.alertId ? { ...a, isRead: true } : a
      );
      return { ...state, alerts, unreadCount: computeUnread(alerts) };
    }
    case 'SET_TRADING_STAGE':
      return { ...state, tradingStage: action.stage };
    case 'SET_PRICE': {
      const alerts = state.alerts.map(a =>
        a.id === action.price.alertId ? { ...a, status: 'priced' as const } : a
      );
      return { ...state, alerts, currentPrice: action.price, tradingStage: 'priced' };
    }
    case 'SET_CONFIRMATION': {
      const alerts = state.alerts.map(a =>
        a.id === action.confirmation.alertId ? { ...a, status: 'accepted' as const } : a
      );
      return { ...state, alerts, currentConfirmation: action.confirmation, tradingStage: 'confirmed' };
    }
    case 'PRICE_EXPIRED': {
      const alerts = state.alerts.map(a =>
        a.id === action.alertId ? { ...a, status: 'expired' as const } : a
      );
      return { ...state, alerts, currentPrice: null, tradingStage: 'detail' };
    }
    case 'REJECT_PRICE': {
      const alerts = state.alerts.map(a =>
        a.id === action.alertId ? { ...a, status: 'rejected' as const } : a
      );
      return { ...state, alerts, currentPrice: null, tradingStage: 'detail' };
    }
    case 'DISMISS_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.map(n =>
          n.id === action.notificationId ? { ...n, dismissed: true } : n
        ),
      };
    case 'UPDATE_DEMO_SETTINGS':
      return { ...state, demoSettings: { ...state.demoSettings, ...action.settings } };
    case 'RESET_STATE':
      resetCounters();
      return { ...initialState, demoSettings: state.demoSettings };
    default:
      return state;
  }
}

// ─── Context ─────────────────────────────────────────────────────

interface FxRollContextValue {
  state: FxRollState;
  dispatch: React.Dispatch<FxRollAction>;
  requestPrice: (alertId: string) => void;
  acceptPrice: (alertId: string) => void;
  rejectPrice: (alertId: string) => void;
  triggerAlert: () => void;
}

const FxRollContext = createContext<FxRollContextValue | null>(null);

// ─── Provider ────────────────────────────────────────────────────

export function FxRollProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(fxRollReducer, initialState);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear pending timeouts on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, []);

  // Auto-generation timer
  useEffect(() => {
    if (!state.demoSettings.isRunning) {
      if (intervalRef.current) clearTimeout(intervalRef.current);
      return;
    }

    const scheduleNext = () => {
      const { alertFrequencyMin, alertFrequencyMax } = state.demoSettings;
      const delay = (Math.random() * (alertFrequencyMax - alertFrequencyMin) + alertFrequencyMin) * 1000;
      intervalRef.current = setTimeout(() => {
        const alert = generateFxRollAlert();
        const notification = generateToastNotification(alert);
        dispatch({ type: 'ADD_ALERT', alert, notification });
        scheduleNext();
      }, delay);
    };

    scheduleNext();
    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, [state.demoSettings.isRunning, state.demoSettings.alertFrequencyMin, state.demoSettings.alertFrequencyMax]);

  const triggerAlert = useCallback(() => {
    const alert = generateFxRollAlert();
    const notification = generateToastNotification(alert);
    dispatch({ type: 'ADD_ALERT', alert, notification });
  }, []);

  const requestPrice = useCallback((alertId: string) => {
    dispatch({ type: 'SET_TRADING_STAGE', stage: 'requesting' });
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      const alert = state.alerts.find(a => a.id === alertId);
      if (!alert) return;
      const price = generateFxSwapPrice(alert);
      dispatch({ type: 'SET_PRICE', price });
    }, 1000 + Math.random() * 1000);
  }, [state.alerts]);

  const acceptPrice = useCallback((alertId: string) => {
    dispatch({ type: 'SET_TRADING_STAGE', stage: 'accepting' });
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      const alert = state.alerts.find(a => a.id === alertId);
      const price = state.currentPrice;
      if (!alert || !price) return;
      const confirmation = generateTradeConfirmation(alert, price);
      dispatch({ type: 'SET_CONFIRMATION', confirmation });
    }, 800 + Math.random() * 400);
  }, [state.alerts, state.currentPrice]);

  const rejectPrice = useCallback((alertId: string) => {
    dispatch({ type: 'REJECT_PRICE', alertId });
  }, []);

  return (
    <FxRollContext.Provider value={{ state, dispatch, requestPrice, acceptPrice, rejectPrice, triggerAlert }}>
      {children}
    </FxRollContext.Provider>
  );
}

export function useFxRoll() {
  const ctx = useContext(FxRollContext);
  if (!ctx) throw new Error('useFxRoll must be used inside FxRollProvider');
  return ctx;
}
