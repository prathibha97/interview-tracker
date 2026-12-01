'use client';

import { BrandMark } from '@/components/brand/brand-mark';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Inbox, Users, CalendarDays, MessageSquareText, BriefcaseBusiness, ChartNoAxesCombined, Settings2 } from 'lucide-react';
import { UserRole } from '@/lib/generated/prisma';
import { cn } from '@/lib/utils';

const navigation = [
  { title: 'Hiring desk', href: '/dashboard', icon: Inbox },
  { title: 'Candidates', href: '/dashboard/candidates', icon: Users },
  { title: 'Interviews', href: '/dashboard/interviews', icon: CalendarDays },
  { title: 'Feedback', href: '/dashboard/feedback', icon: MessageSquareText },
  { title: 'Positions', href: '/dashboard/positions', icon: BriefcaseBusiness, management: true },
  { title: 'Reports', href: '/dashboard/reports', icon: ChartNoAxesCombined, management: true },
  { title: 'Settings', href: '/dashboard/settings', icon: Settings2, admin: true },
];

export function DashboardNav({ role, mobile = false, onNavigate }: { role?: UserRole; mobile?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const manager = role === UserRole.ADMIN || role === UserRole.MANAGER;
  return (
    <nav aria-label={mobile ? 'Mobile workspace' : 'Workspace'} className={cn('workspace-nav', mobile ? 'workspace-nav-mobile' : 'workspace-nav-desktop')}>
      <p className='nav-caption'>Workspace</p>
      {navigation.filter(item => (!item.management || manager) && (!item.admin || role === UserRole.ADMIN)).map(item => {
        const active = item.href === '/dashboard' ? pathname === item.href : pathname.startsWith(item.href);
        return <Link key={item.href} href={item.href} onClick={onNavigate} aria-current={active ? 'page' : undefined} className={cn('workspace-nav-link', active && 'is-active')}><item.icon size={18} aria-hidden='true' />{item.title}</Link>;
      })}
      <div className='nav-endnote'><BrandMark /><p>Good conversations.<br />Clear next steps.</p></div>
    </nav>
  );
}
