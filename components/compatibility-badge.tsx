import type { CompatibilityStatus } from '@/lib/types';
import { compatibilityLabel } from '@/lib/utils';

export function CompatibilityBadge({ status, compact = false }: { status: CompatibilityStatus; compact?: boolean }) {
  return <span className={`compat-badge compat-${status} ${compact ? 'is-compact' : ''}`}><i />{compatibilityLabel(status)}</span>;
}
