import { BrandMark } from '@/components/brand/brand-mark';
import Link from 'next/link';

export default function Header({ label }: { label: string }) {
  return <div className='flex flex-col gap-5'><Link href='/' className='flex items-center gap-3 text-sm font-medium'><BrandMark />Stagebook</Link><div><h1 className='font-serif text-3xl tracking-tight'>Welcome to your workspace.</h1><p className='mt-3 text-sm text-muted-foreground'>{label}</p></div></div>;
}
