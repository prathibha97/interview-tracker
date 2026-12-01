import Link from 'next/link';
import { Plus } from 'lucide-react';
import { HiringDesk } from '@/components/dashboard/hiring-desk';
import { getHiringDesk } from '@/data/hiring-desk';
import { Button } from '@/components/ui/button';

export const metadata = { title: 'Hiring desk' };

export default async function DashboardPage() {
  const data = await getHiringDesk();
  return <div><div className='desk-pagehead'><div><span className='desk-eyebrow'>Your hiring workspace</span><h1>Keep hiring moving.</h1><p>{data.manager ? 'The people, conversations, and follow-ups that need you next.' : 'Your upcoming conversations and interview feedback, in one place.'}</p></div><Button asChild><Link href='/dashboard/candidates/new'><Plus aria-hidden='true' />Add candidate</Link></Button></div><HiringDesk data={data} /></div>;
}
