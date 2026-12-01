'use client';

import { useId } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value: number;
  onChange: (value: number) => void;
  size?: 'sm' | 'md' | 'lg';
  readOnly?: boolean;
  label?: string;
}

export function StarRating({ value, onChange, className, size = 'md', readOnly = false, label = 'Rating', ...props }: StarRatingProps) {
  const name = useId();
  const iconSize = size === 'sm' ? 'size-4' : size === 'lg' ? 'size-6' : 'size-5';
  if (readOnly) return <div {...props} role='img' aria-label={`${label}: ${value} out of 5`} className={cn('flex gap-1', className)}>{[1, 2, 3, 4, 5].map(rating => <Star key={rating} aria-hidden='true' className={cn(iconSize, rating <= value ? 'fill-primary text-primary' : 'text-muted-foreground')} />)}</div>;
  return <div {...props} role='radiogroup' aria-label={label} className={cn('flex flex-wrap items-center gap-1', className)}>{[1, 2, 3, 4, 5].map(rating => <label key={rating} className='flex min-h-10 min-w-8 cursor-pointer items-center justify-center rounded-sm'><input className='peer sr-only' type='radio' name={name} value={rating} checked={value === rating} onChange={() => onChange(rating)} /><Star aria-hidden='true' className={cn(iconSize, 'rounded-sm peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ring', rating <= value ? 'fill-primary text-primary' : 'text-muted-foreground')} /><span className='sr-only'>{rating} out of 5</span></label>)}</div>;
}
