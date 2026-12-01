import { cn } from '@/lib/utils';

/** An open record book, with three steps marking the hiring journey. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox='0 0 40 40' className={cn('brand-symbol', className)} aria-hidden='true' focusable='false'>
      <rect width='40' height='40' rx='9' fill='currentColor' />
      <path d='M8 10h7c3 0 5 2 5 2s2-2 5-2h7v21h-7c-3 0-5 2-5 2s-2-2-5-2H8Z' fill='none' stroke='var(--primary-foreground)' strokeWidth='1.7' strokeLinejoin='round' />
      <path d='M20 12v21M12 16h4M12 21h4M24 16h3M24 21h4M24 26h5' stroke='var(--primary-foreground)' strokeWidth='1.7' strokeLinecap='round' />
    </svg>
  );
}
