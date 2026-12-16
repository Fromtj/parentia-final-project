'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, TriangleAlert, X } from 'lucide-react';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';

export type ToastTone = 'success' | 'error' | 'warning' | 'info';
type ToastItem = { id: number; tone: ToastTone; message: string };
type ToastContextValue = { toast: (tone: ToastTone, message: string) => void; dismiss: (id: number) => void };
const ToastContext = createContext<ToastContextValue | null>(null);
const styles: Record<ToastTone, { icon: typeof CheckCircle2; className: string }> = {
  success: { icon: CheckCircle2, className: 'border-success/30 bg-surface text-success' },
  error: { icon: AlertCircle, className: 'border-danger/30 bg-surface text-danger' },
  warning: { icon: TriangleAlert, className: 'border-terracotta/40 bg-surface text-ink' },
  info: { icon: Info, className: 'border-line bg-surface text-ink' },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const actions = useTranslations('actions');
  const reduced = useReducedMotion();
  const dismiss = useCallback((id: number) => setItems((current) => current.filter((item) => item.id !== id)), []);
  const toast = useCallback((tone: ToastTone, message: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setItems((current) => [...current.slice(-3), { id, tone, message }]);
    window.setTimeout(() => dismiss(id), 4200);
  }, [dismiss]);
  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);
  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-4 top-20 z-[100] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-2" aria-live="polite" aria-atomic="false">
        <AnimatePresence initial={false}>
          {items.map((item) => {
            const Icon = styles[item.tone].icon;
            return (
              <motion.div key={item.id} initial={reduced ? false : { opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduced ? undefined : { opacity: 0, y: -6 }} transition={{ duration: 0.18 }} role={item.tone === 'error' ? 'alert' : 'status'} className={`pointer-events-auto flex items-start gap-3 rounded-control border px-4 py-3 shadow-soft ${styles[item.tone].className}`}>
                <Icon aria-hidden className="mt-0.5 size-5 shrink-0" />
                <p className="min-w-0 flex-1 text-sm">{item.message}</p>
                <button type="button" onClick={() => dismiss(item.id)} aria-label={actions('close')} className="rounded-control p-1 opacity-65 transition-opacity hover:opacity-100"><X aria-hidden className="size-4" /></button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context.toast;
}
