'use client';

import { useTranslations } from 'next-intl';
import { useState, type ReactNode } from 'react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Container,
  Drawer,
  Dropdown,
  EmptyState,
  ErrorState,
  FadeIn,
  FormField,
  Input,
  LoadingState,
  Modal,
  Pagination,
  Radio,
  SearchBar,
  Select,
  Skeleton,
  Spinner,
  Switch,
  Tabs,
  Textarea,
} from '@/shared/ui';
import { FormExample } from './FormExample';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2>{title}</h2>
      <Card className="flex flex-col gap-4">{children}</Card>
    </section>
  );
}

export function UiKitPage() {
  const t = useTranslations('uiKit');
  const enums = useTranslations('enums');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [overlay, setOverlay] = useState<'modal' | 'drawer' | null>(null);
  const close = () => setOverlay(null);

  return (
    <Container className="flex flex-col gap-8 py-10">
      <div>
        <h1>UI Kit</h1>
        <p className="text-muted">{t('intro')}</p>
      </div>
      <Section title={t('buttons')}>
        <div className="flex flex-wrap gap-3">
          {(['primary', 'secondary', 'ghost', 'danger'] as const).map((variant) => (
            <Button key={variant} variant={variant} onClick={() => setPage(1)}>
              {t(variant)}
            </Button>
          ))}
          <Button disabled>{t('disabled')}</Button>
        </div>
      </Section>
      <Section title={t('fields')}>
        <SearchBar value={search} onChange={setSearch} />
        <FormField label={t('sample')}>{(control) => <Input {...control} />}</FormField>
        <FormField label={t('message')}>{(control) => <Textarea {...control} />}</FormField>
        <FormField label={t('sample')}>
          {(control) => (
            <Select {...control} options={(['online', 'hybrid', 'in-person'] as const).map((value) => ({ value, label: enums(`workFormat.${value}`) }))} />
          )}
        </FormField>
      </Section>
      <Section title={t('options')}>
        <Checkbox label={enums('schedule.weekends')} />
        <Radio name="demo" label={enums('workFormat.online')} defaultChecked />
        <Radio name="demo" label={enums('workFormat.hybrid')} />
        <Switch label={t('sample')} />
      </Section>
      <Section title={t('display')}>
        <div className="flex flex-wrap items-center gap-3">
          <Avatar name="Parentia User" />
          {(['neutral', 'accent', 'success', 'danger'] as const).map((tone) => (
            <Badge key={tone} tone={tone}>
              {t('sample')}
            </Badge>
          ))}
          <Spinner />
        </div>
        <Skeleton className="w-2/3" />
        <FadeIn>
          <Card>{t('sample')}</Card>
        </FadeIn>
        <Tabs
          label={t('display')}
          items={[
            { id: 'one', label: t('tabOne'), content: <p>{t('tabOne')}</p> },
            { id: 'two', label: t('tabTwo'), content: <p>{t('tabTwo')}</p> },
          ]}
        />
        <Pagination page={page} pageCount={3} onChange={setPage} />
      </Section>
      <Section title={t('overlays')}>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => setOverlay('modal')}>
            {t('openModal')}
          </Button>
          <Button variant="secondary" onClick={() => setOverlay('drawer')}>
            {t('openDrawer')}
          </Button>
          <Dropdown align="left" variant="secondary" trigger={t('openMenu')}>
            {(closeMenu) => (
              <Button variant="ghost" onClick={closeMenu}>
                {t('sample')}
              </Button>
            )}
          </Dropdown>
        </div>
        <Modal open={overlay === 'modal'} onClose={close} title={t('sample')}>
          <p>{t('intro')}</p>
        </Modal>
        <Drawer open={overlay === 'drawer'} onClose={close} title={t('sample')}>
          <p>{t('intro')}</p>
        </Drawer>
      </Section>
      <Section title={t('states')}>
        <LoadingState />
        <EmptyState />
        <ErrorState onRetry={() => setPage(1)} />
      </Section>
      <FormExample />
    </Container>
  );
}
