'use client';
import { useState, type ReactNode } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useForm, type FieldValues, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import { db, DomainError } from '@/shared/api';
import { useCollection, useCurrentUser } from '@/shared/hooks';
import { pickText } from '@/shared/lib';
import type { Locale, Role, User } from '@/shared/types';
import { Alert, Button, Checkbox, EmptyState, Input, LoadingState, Select, Textarea, useToast } from '@/shared/ui';

export function useDb() {
  const user = useCurrentUser();
  const data = {
    users: useCollection(db.users), requests: useCollection(db.requests), services: useCollection(db.services),
    applications: useCollection(db.applications), reviews: useCollection(db.reviews), favorites: useCollection(db.favorites),
    notifications: useCollection(db.notifications), specialists: useCollection(db.specialistProfiles), parents: useCollection(db.parentProfiles),
  };
  const ready = user && Object.values(data).every(Boolean);
  return ready ? ({ user, ...data } as { user: User } & { [K in keyof typeof data]: NonNullable<(typeof data)[K]> }) : null;
}
export type Data = NonNullable<ReturnType<typeof useDb>>;

export function Page({ title, role, children }: { title: string; role?: Role; children: (d: Data) => ReactNode }) {
  const t = useTranslations('dash');
  const d = useDb();
  return (
    <div className="grid min-w-0 gap-5">
      <h1 className="font-serif text-3xl">{t(title)}</h1>
      {!d ? <LoadingState /> : role && d.user.activeRole !== role ? <EmptyState title={t('roleOnly')} text={t(`role_${role}`)} /> : children(d)}
    </div>
  );
}

/** Runs a mutation and shows a translated domain error. */
export function useAction() {
  const t = useTranslations();
  const notify = useToast();
  const [error, setError] = useState('');
  const run = (fn: () => unknown) => {
    try { fn(); setError(''); notify('success', t('dash.saved')); return true; } catch (e) {
      const message = t(e instanceof DomainError ? `errors.${e.code}` : 'errors.invalidData');
      setError(message); notify('error', message);
      return false;
    }
  };
  return { run, alert: error && <Alert tone="danger">{error}</Alert> };
}

export interface FieldDef {
  name: string; label: string; kind?: 'text' | 'long' | 'number' | 'date' | 'select' | 'multi' | 'bool' | 'list' | 'password';
  options?: readonly string[]; ns?: string;
}

const get = (o: unknown, path: string): unknown => path.split('.').reduce<unknown>((v, k) => (v as Record<string, unknown> | undefined)?.[k], o);

export function SchemaForm<S extends z.ZodType>({ schema, fields, initial, onSave }: {
  schema: S; fields: FieldDef[]; initial?: object; onSave: (values: z.output<S>) => void;
}) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const { run, alert } = useAction();
  const [saved, setSaved] = useState(false);
  const show = (v: unknown): string => (v && typeof v === 'object' ? pickText(v as { ru: string; en: string }, locale) : String(v ?? ''));
  const defaults: Record<string, unknown> = {};
  for (const f of fields) {
    const v = get(initial, f.name);
    const value = f.kind === 'multi' ? v ?? [] : f.kind === 'bool' ? Boolean(v) : f.kind === 'list' ? ((v as unknown[]) ?? []).map(show).join(', ') : show(v);
    const keys = f.name.split('.');
    let node = defaults;
    keys.slice(0, -1).forEach((k) => { node = (node[k] ??= {}) as Record<string, unknown>; });
    node[keys.at(-1) as string] = value;
  }
  // Empty strings become undefined and lists are split before Zod sees them.
  const clean = (raw: unknown, path = ''): unknown => {
    const def = fields.find((f) => f.name === path);
    if (def?.kind === 'list') return String(raw).split(',').map((s) => s.trim()).filter(Boolean);
    if (def?.kind === 'number') return raw === '' ? undefined : Number(raw);
    if (def?.kind === 'multi' || typeof raw !== 'object' || raw === null) return raw === '' ? undefined : raw;
    if (Object.keys(raw).every((k) => /^\d+$/.test(k))) return Object.values(raw).map((v, i) => clean(v, `${path}.${i}`));
    const entries = Object.entries(raw).map(([k, v]) => [k, clean(v, path ? `${path}.${k}` : k)] as const);
    return entries.every(([, v]) => v === undefined) && path ? undefined : Object.fromEntries(entries);
  };
  // Keep the RU/EN pair of seeded text that the user did not change.
  const restore = (value: unknown, original: unknown): unknown => {
    if (original && typeof original === 'object' && 'ru' in original) return value === show(original) ? original : value;
    if (Array.isArray(value)) return value.map((v, i) => restore(v, (original as unknown[] | undefined)?.[i]));
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, restore(v, get(original, k))]));
    return value;
  };
  const resolver = zodResolver(schema as never) as unknown as Resolver<FieldValues>;
  const { register, handleSubmit, formState } = useForm<FieldValues>({
    defaultValues: defaults,
    resolver: (values, context, options) => resolver(clean(values) as FieldValues, context, options),
  });
  return (
    <form className="grid max-w-2xl gap-4" noValidate onChange={() => setSaved(false)}
      onSubmit={handleSubmit((v) => setSaved(run(() => onSave(restore(v, initial) as z.output<S>))))}>
      {fields.map((f) => {
        const error = get(formState.errors, f.name) as { message?: string } | undefined;
        const label = t(`dash.${f.label}`);
        const opt = (o: string) => (f.ns ? t(`enums.${f.ns}.${o}`) : o);
        const reg = register(f.name);
        return (
          <fieldset key={f.name} className="grid min-w-0 gap-1">
            {f.kind === 'bool' ? <Checkbox label={label} {...reg} /> : (
              <label className="grid gap-1 text-sm">
                {f.kind !== 'multi' && label}
                {f.kind === 'long' ? <Textarea {...reg} />
                  : f.kind === 'select' ? <Select {...reg} options={[{ value: '', label: '—' }, ...(f.options ?? []).map((o) => ({ value: o, label: opt(o) }))]} />
                  : f.kind !== 'multi' && <Input type={f.kind === 'list' ? 'text' : f.kind ?? 'text'} {...reg} />}
              </label>
            )}
            {f.kind === 'multi' && <><legend className="text-sm">{label}</legend>{f.options?.map((o) => <Checkbox key={o} value={o} label={opt(o)} {...register(f.name)} />)}</>}
            {error?.message && <p className="text-sm text-danger">{t(error.message)}</p>}
          </fieldset>
        );
      })}
      {alert}
      {saved && <Alert tone="success">{t('dash.saved')}</Alert>}
      <Button type="submit">{t('dash.save')}</Button>
    </form>
  );
}
