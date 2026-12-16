import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../lib/cn';

const field =
  'w-full rounded-control border border-line bg-surface px-3 text-sm text-ink placeholder:text-muted shadow-none transition-colors duration-150 ' +
  'focus:border-terracotta-deep focus:outline-none focus:ring-2 focus:ring-terracotta/20 ' +
  'aria-[invalid=true]:border-danger disabled:cursor-not-allowed disabled:opacity-50';

export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input className={cn(field, 'min-h-11', className)} {...props} />;
}

export function Textarea({ className, rows = 4, ...props }: ComponentProps<'textarea'>) {
  return <textarea rows={rows} className={cn(field, 'py-2.5', className)} {...props} />;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends ComponentProps<'select'> {
  options: readonly SelectOption[];
  placeholder?: string;
}

export function Select({ options, placeholder, className, ...props }: SelectProps) {
  return (
    <select className={cn(field, 'min-h-11', className)} {...props}>
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export interface ChoiceProps extends Omit<ComponentProps<'input'>, 'type'> {
  label: ReactNode;
}

function Choice({ type, label, className, ...props }: ChoiceProps & { type: 'checkbox' | 'radio' }) {
  return (
    <label className={cn('flex min-h-9 items-center gap-2.5 text-sm', className)}>
      <input type={type} className="size-4 shrink-0 accent-terracotta-deep" {...props} />
      <span>{label}</span>
    </label>
  );
}

export const Checkbox = (props: ChoiceProps) => <Choice type="checkbox" {...props} />;
export const Radio = (props: ChoiceProps) => <Choice type="radio" {...props} />;

export function Switch({ label, className, ...props }: ChoiceProps) {
  return (
    <label className={cn('flex min-h-11 items-center justify-between gap-4 text-sm', className)}>
      <span>{label}</span>
      <span className="relative inline-flex shrink-0">
        <input type="checkbox" role="switch" className="peer h-6 w-11 cursor-pointer appearance-none rounded-pill bg-control transition-colors checked:bg-terracotta-deep disabled:opacity-50" {...props} />
        <span aria-hidden className="pointer-events-none absolute top-1 left-1 size-4 rounded-pill bg-surface transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  );
}
