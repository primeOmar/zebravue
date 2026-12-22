import { STAGING } from '@/lib/site';

/**
 * Staging-only marker for unconfirmed content. Renders NOTHING on public builds,
 * so placeholders can never leak to the live site (Brief §11, §13).
 */
export default function Pending({ label = 'CLIENT TO SUPPLY' }: { label?: string }) {
  if (!STAGING) return null;
  return <span className="pending" data-pending={label}>[{label}]</span>;
}
