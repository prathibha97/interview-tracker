'use client';

import { BrandMark } from '@/components/brand/brand-mark';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Menu, PanelLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { UserRole } from '@/lib/generated/prisma';
import { DashboardNav } from './dashboard-nav';

type HeaderUser = { name?: string | null; email?: string | null; image?: string | null; role?: UserRole };

export function DashboardHeader({ user }: { user: HeaderUser }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const section = pathname.split('/')[2];
  const title = section ? section.charAt(0).toUpperCase() + section.slice(1) : 'Hiring desk';
  const initials = user.name?.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase() || 'U';
  return (
    <header className='workspace-header'>
      <Link href='/dashboard' className='workspace-brand'><BrandMark /><span>Stagebook</span></Link>
      <div className='workspace-breadcrumb'>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button variant='ghost' size='icon' className='md:hidden' aria-label='Open navigation'><Menu aria-hidden='true' /></Button></DialogTrigger>
          <DialogContent className='max-w-sm'><DialogTitle>Stagebook</DialogTitle><DialogDescription>Navigate your hiring workspace.</DialogDescription><DashboardNav role={user.role} mobile onNavigate={() => setOpen(false)} /></DialogContent>
        </Dialog>
        <PanelLeft className='hidden md:block' size={16} aria-hidden='true' /><span className='hidden lg:inline'>Workspace <span className='mx-3 opacity-40'>/</span></span><span>{title}</span>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild><Button variant='ghost' className='workspace-account' aria-label='Open account menu'><span className='hidden sm:block'>{user.name || 'Your account'}</span><Avatar className='size-8'><AvatarImage src={user.image || ''} alt='' /><AvatarFallback>{initials}</AvatarFallback></Avatar></Button></DropdownMenuTrigger>
        <DropdownMenuContent align='end' className='w-56'><div className='border-b px-2 py-3'><p className='font-medium'>{user.name}</p><p className='truncate text-sm text-muted-foreground'>{user.email}</p></div><DropdownMenuItem asChild><Link href='/dashboard/profile'>Your profile</Link></DropdownMenuItem>{user.role === UserRole.ADMIN && <DropdownMenuItem asChild><Link href='/dashboard/settings'>Workspace settings</Link></DropdownMenuItem>}<DropdownMenuItem onSelect={() => void signOut({ callbackUrl: '/login' })}>Sign out</DropdownMenuItem></DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
