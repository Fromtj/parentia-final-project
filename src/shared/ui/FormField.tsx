'use client';

import { useTranslations } from 'next-intl';
import { useId, type ReactNode } from 'react';

export interface FieldControlProps {
  id: string;
  'aria-invalid': boolean;
  'aria-describedby': string | undefined;
}

export interface FormFieldProps {
  label: ReactNode;
  hint?: ReactNode;
  /** A "validation.*" key produced by a schema in shared/schemas. */
  error?: string;
  children: (control: FieldControlProps) => ReactNode;
}

export function FormField({ label, hint, error, children }: FormFieldProps) {
  const t = useTranslations('validation');
  const id = useId();
  const messageId = `${id}-message`;
  const key = error?.startsWith('validation.') ? error.slice('validation.'.length) : 'invalid';

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': error || hint ? messageId : undefined })}
      {error ? (
        <p id={messageId} role="alert" className="text-danger text-sm">
          {t(key)}
        </p>
      ) : hint ? (
        <p id={messageId} className="text-muted text-sm">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
