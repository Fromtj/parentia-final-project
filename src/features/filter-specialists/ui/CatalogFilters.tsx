'use client';
import { useState, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { Button, Drawer, Input, Select, EmptyState } from '@/shared/ui';

export interface Field { key: string; label: string; options?: { value: string; label: string }[]; type?: 'number' | 'text' | 'date' }
export type Values = Record<string, string>;

interface Props<T> {
  fields: Field[]; sorts: { value: string; label: string }[]; initial?: Values;
  apply: (values: Values) => T[]; render: (item: T) => ReactNode;
}

export function CatalogFilters<T>({ fields, sorts, initial = {}, apply, render }: Props<T>) {
  const t = useTranslations('public');
  const [values, setValues] = useState<Values>(initial);
  const [open, setOpen] = useState(false);
  const [limit, setLimit] = useState(9);
  const set = (key: string, value: string) => { setValues((v) => ({ ...v, [key]: value })); setLimit(9); };
  const reset = () => { setValues({}); setLimit(9); };
  const items = apply(values);
  const chips = fields.flatMap((f) => {
    const v = values[f.key];
    return v ? [{ key: f.key, text: `${f.label}: ${f.options?.find((o) => o.value === v)?.label ?? v}` }] : [];
  });
  const panel = (
    <div className="grid gap-3">
      {fields.map((f) => (
        <label key={f.key} className="grid gap-1 text-sm">
          {f.label}
          {f.options ? (
            <Select value={values[f.key] ?? ''} options={[{ value: '', label: t('any') }, ...f.options]} onChange={(e) => set(f.key, e.target.value)} />
          ) : (
            <Input type={f.type} min={0} value={values[f.key] ?? ''} onChange={(e) => set(f.key, e.target.value)} />
          )}
        </label>
      ))}
      <Button variant="ghost" onClick={reset}>{t('reset')}</Button>
    </div>
  );
  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <aside className="hidden lg:block">{panel}</aside>
      <div className="min-w-0">
        <Input type="search" aria-label={t('search')} placeholder={t('search')} value={values.q ?? ''} onChange={(e) => set('q', e.target.value)} />
        <div className="my-4 flex flex-wrap items-center gap-3">
          <Button variant="secondary" className="lg:hidden" onClick={() => setOpen(true)}>{t('filters')}</Button>
          <p className="mr-auto text-sm" aria-live="polite">{t('found', { count: items.length })}</p>
          <Select aria-label={t('sort')} className="w-auto" value={values.sort ?? sorts[0]?.value} options={sorts} onChange={(e) => set('sort', e.target.value)} />
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          {chips.map((c) => <Button key={c.key} size="sm" variant="secondary" onClick={() => set(c.key, '')}>{c.text} ×</Button>)}
        </div>
        {items.length ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{items.slice(0, limit).map(render)}</div>
        ) : (
          <EmptyState action={<Button onClick={reset}>{t('reset')}</Button>} />
        )}
        {items.length > limit && <Button variant="secondary" className="mt-6" onClick={() => setLimit(limit + 9)}>{t('more')}</Button>}
      </div>
      <Drawer side="left" open={open} onClose={() => setOpen(false)} title={t('filters')}>{panel}</Drawer>
    </div>
  );
}
