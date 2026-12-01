import { auth } from '@/auth';
import { db } from '@/lib/db';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { UserRole } from '@/lib/generated/prisma';
import { activeCandidateStatuses, readableStatus } from '@/lib/hiring';

export default async function PositionPipelinePage({ params }: { params: Promise<{ positionId: string }> }) {
  const session = await auth();
  if (!session?.user) redirect('/login');
  if (session.user.role !== UserRole.ADMIN && session.user.role !== UserRole.MANAGER) redirect('/dashboard');
  const { positionId } = await params;
  const position = await db.position.findUnique({ where: { id: positionId }, include: { workflow: { include: { stages: { orderBy: { order: 'asc' } } } }, candidates: { where: { isActive: true, isArchived: false, status: { in: [...activeCandidateStatuses] } }, include: { interviews: { where: { status: { in: ['SCHEDULED', 'COMPLETED'] }, positionId }, select: { id: true, stageId: true, stage: { select: { name: true } }, startTime: true, status: true }, orderBy: { startTime: 'desc' }, take: 1 } }, orderBy: { name: 'asc' } } } });
  if (!position) notFound();
  const configured = position.workflow?.stages || [];
  const stageIds = new Set(configured.map(stage => stage.id));
  const lanes = [{ id: 'unassigned', name: 'No interview stage' }, ...configured.map(stage => ({ id: stage.id, name: stage.name })), ...(position.candidates.some(candidate => { const stageId = candidate.interviews[0]?.stageId; return stageId && !stageIds.has(stageId); }) ? [{ id: 'previous', name: 'Previous workflow stages' }] : [])];
  return <div><Link href='/dashboard/positions' className='mb-6 inline-block text-sm text-muted-foreground underline underline-offset-4'>All positions</Link><div className='desk-pagehead'><div><span className='desk-eyebrow'>{position.department || 'Hiring'} · {position.isActive ? 'Open position' : 'Inactive position'}</span><h1>{position.title}</h1><p>{position.workflow?.name || 'No workflow assigned'} · {position.candidates.length} active candidates</p></div><Button variant='outline' asChild><Link href={`/dashboard/positions/${position.id}/edit`}>Edit position</Link></Button></div><div className='mb-7 border-y py-4'><h2 className='text-sm font-medium'>Latest interview stage</h2><p className='mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground'>Grouped by each candidate’s latest scheduled or completed interview. Open a candidate to review feedback or schedule the next conversation.</p></div>{position.candidates.length === 0 ? <div className='desk-empty'><h3>No active candidates yet.</h3><p>Add a candidate and assign them to this position to start the pipeline.</p><Button className='mt-5' asChild><Link href='/dashboard/candidates/new'>Add candidate</Link></Button></div> : <div className='pipeline-grid'>{lanes.map(lane => {
    const candidates = position.candidates.filter(candidate => { const stageId = candidate.interviews[0]?.stageId; return lane.id === 'unassigned' ? !stageId : lane.id === 'previous' ? !!stageId && !stageIds.has(stageId) : stageId === lane.id; });
    return <section key={lane.id} className='pipeline-lane'><h2>{lane.name}<span className='text-muted-foreground'>{candidates.length}</span></h2>{candidates.length ? candidates.map(candidate => <Link key={candidate.id} href={`/dashboard/candidates/${candidate.id}`} className='pipeline-candidate'><h3>{candidate.name}</h3><p>{candidate.interviews[0] ? `${readableStatus(candidate.interviews[0].status)} · ${new Intl.DateTimeFormat('en', { timeZone: 'UTC', month: 'short', day: 'numeric' }).format(candidate.interviews[0].startTime)}` : 'No interview recorded'}</p>{lane.id === 'previous' && <p>{candidate.interviews[0]?.stage?.name}</p>}<span className='desk-label'>{readableStatus(candidate.status)}</span></Link>) : <p className='py-5 text-sm text-muted-foreground'>No candidates in this stage.</p>}</section>;
  })}</div>}</div>;
}
