'use client';

import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { cn } from '../lib/cn';
import { Button } from './Button';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

function BaseDialog({ open, onClose, title, children, className }: DialogProps & { className: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const t = useTranslations('actions');

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className={cn('bg-surface text-ink shadow-raised backdrop:bg-ink/40 p-0', className)}
    >
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId}>{title}</h2>
          <Button variant="ghost" size="sm" aria-label={t('close')} onClick={onClose}>
            <X aria-hidden className="size-4" />
          </Button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export function Modal(props: DialogProps) {
  return <BaseDialog {...props} className="rounded-card m-auto w-[min(32rem,calc(100%-2rem))]" />;
}

export function Drawer({ side = 'right', ...props }: DialogProps & { side?: 'left' | 'right' }) {
  return (
    <BaseDialog
      {...props}
      className={cn('m-0 h-dvh max-h-dvh w-[min(20rem,90%)]', side === 'right' ? 'ml-auto' : 'mr-auto')}
    />
  );
}

export interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  text: string;
  confirmLabel?: string;
}

/** Required before every destructive action. */
export function ConfirmDialog({ open, onClose, onConfirm, title, text, confirmLabel }: ConfirmDialogProps) {
  const t = useTranslations('actions');
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="text-muted text-sm">{text}</p>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          {t('cancel')}
        </Button>
        <Button
          variant="danger"
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          {confirmLabel ?? t('confirm')}
        </Button>
      </div>
    </Modal>
  );
}
