import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { View, StyleSheet } from "react-native";
import { Toast, type ToastProps, type ToastVariant } from "./Toast";

type ToastOptions = Omit<ToastProps, "onDismiss"> & {
  id?: string;
  /** Auto-dismiss timeout in milliseconds. Set to 0 to disable. */
  durationMs?: number;
};

type ToastContextValue = {
  show: (options: ToastOptions) => void;
  hide: (id: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (ctx == null) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return ctx;
}

type ToastState = ToastOptions & { id: string };

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastState[]>([]);
  const defaultDurationMs = 4000;

  const show = useCallback((options: ToastOptions) => {
    const id = options.id ?? `toast-${Date.now()}`;
    setToasts((prev) => [...prev.filter((t) => t.id !== id), { ...options, id }]);

    const duration = options.durationMs ?? defaultDurationMs;
    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }
  }, []);

  const hide = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ show, hide }}>
      {children}
      <View style={styles.overlay} pointerEvents="box-none">
        {toasts.map((t) => (
          <View key={t.id} style={styles.toastWrap}>
            <Toast
              title={t.title ?? t.message}
              description={t.description}
              message={t.message}
              variant={t.variant}
              action={t.action}
              onDismiss={() => hide(t.id)}
            />
          </View>
        ))}
      </View>
    </ToastContext.Provider>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
    gap: 8,
  },
  toastWrap: {
    marginTop: 8,
  },
});