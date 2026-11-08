import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import { Toast, ToastProps } from './Toast';

export type ToastPlacement =
  'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';

export interface ToastOptions extends Omit<ToastProps, 'id' | 'onClose'> {
  duration?: number;
}

export interface ToastContextType {
  toast: (options: ToastOptions) => string;
  removeToast: (id: string) => void;
}

interface ToastTimer {
  handle: ReturnType<typeof setTimeout> | null;
  startedAt: number;
  remaining: number;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export interface ToastProviderProps {
  children: React.ReactNode;
  placement?: ToastPlacement;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({
  children,
  placement = 'top-right',
}) => {
  const [toasts, setToasts] = useState<ToastProps[]>([]);
  const timersRef = useRef<Map<string, ToastTimer>>(new Map());
  const isPausedRef = useRef(false);

  const clearTimer = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      if (timer.handle) clearTimeout(timer.handle);
      timersRef.current.delete(id);
    }
  }, []);

  const removeToast = useCallback(
    (id: string) => {
      clearTimer(id);
      setToasts(prev => prev.filter(t => t.id !== id));
    },
    [clearTimer]
  );

  const startTimer = useCallback(
    (id: string, timer: ToastTimer) => {
      timer.startedAt = Date.now();
      timer.handle = setTimeout(() => removeToast(id), timer.remaining);
    },
    [removeToast]
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach(timer => {
        if (timer.handle) clearTimeout(timer.handle);
      });
      timers.clear();
    };
  }, []);

  const toast = useCallback(
    ({ duration = 4000, ...options }: ToastOptions) => {
      const id = Math.random().toString(36).substring(2, 9);
      const newToast: ToastProps = {
        ...options,
        id,
        onClose: removeToast,
      };

      setToasts(prev => [...prev, newToast]);

      if (duration > 0) {
        const timer: ToastTimer = { handle: null, startedAt: 0, remaining: duration };
        timersRef.current.set(id, timer);
        if (!isPausedRef.current) startTimer(id, timer);
      }

      return id;
    },
    [removeToast, startTimer]
  );

  // Hovering or focusing the stack gives people the time they need to read or reach a toast.
  const pauseTimers = useCallback(() => {
    isPausedRef.current = true;
    timersRef.current.forEach(timer => {
      if (!timer.handle) return;
      clearTimeout(timer.handle);
      timer.handle = null;
      timer.remaining = Math.max(0, timer.remaining - (Date.now() - timer.startedAt));
    });
  }, []);

  const resumeTimers = useCallback(() => {
    isPausedRef.current = false;
    timersRef.current.forEach((timer, id) => {
      if (!timer.handle) startTimer(id, timer);
    });
  }, [startTimer]);

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) resumeTimers();
  };

  const contextValue = useMemo(() => ({ toast, removeToast }), [toast, removeToast]);

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div
        className={`fj-toast-container fj-toast-container--${placement}`}
        aria-live="polite"
        aria-relevant="additions"
        onMouseEnter={pauseTimers}
        onMouseLeave={resumeTimers}
        onFocus={pauseTimers}
        onBlur={handleBlur}
      >
        {toasts.map(t => (
          <Toast key={t.id} {...t} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a <ToastProvider>');
  }
  return context;
};
