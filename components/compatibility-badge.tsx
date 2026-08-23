'use client';

import type { CompatibilityStatus } from '@/lib/types';
import { useLanguage } from '@/components/language-provider';
import { compatibilityText } from '@/lib/i18n';

export function CompatibilityBadge({ status, compact = false }: { status: CompatibilityStatus; compact?: boolean }) {
  const { language } = useLanguage();
  return <span className={`compat-badge compat-${status} ${compact ? 'is-compact' : ''}`}><i />{compatibilityText(status, language)}</span>;
}
