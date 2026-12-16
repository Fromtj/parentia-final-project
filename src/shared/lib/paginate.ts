import { PAGE_SIZE } from '../constants/enums';
import type { PageResult } from '../types';

export function paginate<T>(items: readonly T[], page = 1, pageSize: number = PAGE_SIZE): PageResult<T> {
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(Math.max(1, page), pageCount);
  return {
    items: items.slice((current - 1) * pageSize, current * pageSize),
    total: items.length,
    page: current,
    pageCount,
  };
}
