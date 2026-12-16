import { ID_PREFIXES, type IdKind } from '../schemas/primitives';

export function createId(kind: IdKind): string {
  return `${ID_PREFIXES[kind]}_${crypto.randomUUID()}`;
}
