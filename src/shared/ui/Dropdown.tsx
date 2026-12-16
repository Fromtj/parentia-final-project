'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cn } from '../lib/cn';
import { buttonClasses, type ButtonVariant } from './Button';

export interface DropdownProps {
  trigger: ReactNode;
  triggerLabel?: string;
  variant?: ButtonVariant;
  align?: 'left' | 'right';
  children: (close: () => void) => ReactNode;
}

/** Disclosure panel: closes on outside click and Escape. */
export function Dropdown({ trigger, triggerLabel, variant = 'ghost', align = 'right', children }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !ref.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      ref.current?.querySelector('button')?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        className={buttonClasses(variant, 'sm')}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={triggerLabel}
        onClick={() => setOpen((value) => !value)}
      >
        {trigger}
      </button>
      {open && (
        <div
          id={panelId}
          className={cn(
            'rounded-card border-line bg-surface shadow-raised absolute z-30 mt-2 flex w-64 max-w-[80vw] flex-col gap-1 border p-2',
            align === 'right' ? 'right-0' : 'left-0',
          )}
        >
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}
