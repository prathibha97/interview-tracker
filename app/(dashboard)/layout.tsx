import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { DashboardNav } from '@/components/dashboard/dashboard-nav';
import { DashboardHeader } from '@/components/dashboard/dashboard-header';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect('/login');
  return <div className='workspace-shell'><a href='#main-content' className='skip-link'>Skip to content</a><DashboardHeader user={session.user} /><div className='workspace-body'><DashboardNav role={session.user.role} /><main id='main-content' className='workspace-content'>{children}</main></div></div>;
}
