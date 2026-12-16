import type { Locale } from '../../types';

/** One file per owner (see CONTRIBUTING.md). Top-level keys must be unique across files. */
export const MESSAGE_FILES = ['common', 'public', 'dashboard', 'community'] as const;

export async function loadMessages(locale: Locale): Promise<Record<string, unknown>> {
  const parts = await Promise.all(
    MESSAGE_FILES.map(async (file) => (await import(`./messages/${locale}/${file}.json`)).default),
  );
  return Object.assign({}, ...parts);
}
