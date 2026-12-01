'use client';

import { useState, useTransition } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { CalendarDays } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { ReportFilters as Filters } from '@/data/reports';

export function ReportFilters({ positions, sources, activeFilters }: { positions: { id: string; title: string }[]; sources: string[]; activeFilters: Filters }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  const [date, setDate] = useState<{ from: Date | undefined; to: Date | undefined }>({ from: activeFilters.startDate, to: activeFilters.endDate });
  const [positionId, setPositionId] = useState(activeFilters.positionId || '');
  const [source, setSource] = useState(activeFilters.source || '');
  const active = !!(activeFilters.startDate || activeFilters.endDate || activeFilters.positionId || activeFilters.source);

  function navigate(clear = false) {
    const next = new URLSearchParams(params.toString());
    const values = { startDate: !clear && date.from ? format(date.from, 'yyyy-MM-dd') : '', endDate: !clear && date.to ? format(date.to, 'yyyy-MM-dd') : '', positionId: clear ? '' : positionId, source: clear ? '' : source };
    Object.entries(values).forEach(([key, value]) => value ? next.set(key, value) : next.delete(key));
    startTransition(() => router.push(`${pathname}?${next.toString()}`, { scroll: false }));
  }
  return <section className='report-filterbar' aria-label='Report filters' aria-busy={pending}>
    <div className='report-filter-field'><label htmlFor='report-dates'>Date range</label><Popover><PopoverTrigger asChild><Button id='report-dates' variant='outline' className='report-date-trigger'><CalendarDays size={16} aria-hidden='true' />{date.from ? `${format(date.from, 'd MMM yyyy')}${date.to ? ` – ${format(date.to, 'd MMM yyyy')}` : ''}` : 'All dates'}</Button></PopoverTrigger><PopoverContent className='w-auto p-0' align='start'><Calendar mode='range' selected={date} onSelect={range => setDate({ from: range?.from, to: range?.to })} autoFocus /><div className='border-t p-3'><Button size='sm' variant='ghost' onClick={() => setDate({ from: undefined, to: undefined })}>Clear dates</Button></div></PopoverContent></Popover></div>
    <div className='report-filter-field'><label htmlFor='report-position'>Position</label><Select value={positionId || '__all_positions__'} onValueChange={value => setPositionId(value === '__all_positions__' ? '' : value)}><SelectTrigger id='report-position'><SelectValue placeholder='All positions' /></SelectTrigger><SelectContent><SelectItem value='__all_positions__'>All positions</SelectItem>{positions.map(item => <SelectItem key={item.id} value={item.id}>{item.title}</SelectItem>)}</SelectContent></Select></div>
    <div className='report-filter-field'><label htmlFor='report-source'>Source</label><Select value={source || '__all_sources__'} onValueChange={value => setSource(value === '__all_sources__' ? '' : value)}><SelectTrigger id='report-source'><SelectValue placeholder='All sources' /></SelectTrigger><SelectContent><SelectItem value='__all_sources__'>All sources</SelectItem>{sources.map(item => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select></div>
    <div className='report-filter-actions'><Button disabled={pending} onClick={() => navigate()}>{pending ? 'Updating…' : 'Apply filters'}</Button>{active && <Button variant='ghost' disabled={pending} onClick={() => navigate(true)}>Reset</Button>}</div>
  </section>;
}
