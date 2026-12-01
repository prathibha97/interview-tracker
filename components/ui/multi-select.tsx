'use client';

import * as React from 'react';
import { Check, ChevronDown, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

export type Option = { value: string; label: string };
interface MultiSelectProps extends Omit<React.ComponentPropsWithoutRef<'button'>, 'onChange'> {
  options: Option[];
  selected: string[];
  onChange: (selected: string[]) => void;
  placeholder?: string;
}

export function MultiSelect({ options, selected, onChange, placeholder = 'Select options', className, ...triggerProps }: MultiSelectProps) {
  const [open, setOpen] = React.useState(false);
  const toggle = (value: string) => onChange(selected.includes(value) ? selected.filter(item => item !== value) : [...selected, value]);
  return <Popover open={open} onOpenChange={setOpen}><div className={cn('flex min-h-10 w-full flex-wrap items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm', className)}>
    {options.filter(option => selected.includes(option.value)).map(option => <Badge key={option.value} variant='secondary' className='gap-1'>{option.label}<button type='button' onClick={() => toggle(option.value)} className='rounded-sm focus-visible:outline-2 focus-visible:outline-ring' aria-label={`Remove ${option.label}`}><X size={14} aria-hidden='true' /></button></Badge>)}
    <PopoverTrigger asChild><button {...triggerProps} type='button' className='flex min-w-0 flex-1 items-center justify-between gap-3 rounded-sm text-left text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring'>{selected.length ? 'Edit selection' : placeholder}<ChevronDown size={16} aria-hidden='true' /></button></PopoverTrigger>
  </div><PopoverContent className='w-72 p-0' align='start'><Command><CommandInput placeholder='Search options...' /><CommandList><CommandEmpty>No options found.</CommandEmpty><CommandGroup>{options.map(option => <CommandItem key={option.value} value={option.value} keywords={[option.label]} onSelect={() => toggle(option.value)} aria-selected={selected.includes(option.value)}><span className='flex size-4 items-center justify-center rounded-sm border border-input'>{selected.includes(option.value) && <Check size={12} aria-hidden='true' />}</span>{option.label}</CommandItem>)}</CommandGroup></CommandList></Command></PopoverContent></Popover>;
}
