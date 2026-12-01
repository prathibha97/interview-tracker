import { auth } from '@/auth';
import { db } from '@/lib/db';
import { UserRole, type Prisma } from '@/lib/generated/prisma';
import { activeCandidateStatuses, missingFeedback } from '@/lib/hiring';

export async function getHiringDesk() {
  const session = await auth();
  if (!session?.user?.id) throw new Error('Authentication required');
  const userId = session.user.id;
  const manager = session.user.role === UserRole.ADMIN || session.user.role === UserRole.MANAGER;
  const now = new Date();
  const nextWeek = new Date(now.getTime() + 7 * 86400000);
  const candidateScope: Prisma.CandidateWhereInput = {
    isActive: true,
    isArchived: false,
    status: { in: [...activeCandidateStatuses] },
    ...(!manager && { OR: [{ managedById: userId }, { createdById: userId }, { interviews: { some: { interviewers: { some: { id: userId } } } } }] }),
  };
  const interviewScope: Prisma.InterviewWhereInput = {
    candidate: candidateScope,
    ...(!manager && { interviewers: { some: { id: userId } } }),
  };
  const [activeCandidates, positions, completed, toSchedule, upcoming, upcomingCount] = await Promise.all([
    db.candidate.count({ where: candidateScope }),
    manager ? db.position.findMany({ where: { isActive: true }, select: { id: true, title: true, department: true, _count: { select: { candidates: { where: candidateScope } } } }, orderBy: { title: 'asc' } }) : Promise.resolve([]),
    db.interview.findMany({ where: { ...interviewScope, status: 'COMPLETED', endTime: { lte: now } }, select: { id: true, endTime: true, candidate: { select: { id: true, name: true } }, position: { select: { title: true } }, interviewers: { select: { id: true, name: true } }, feedbacks: { select: { interviewerId: true } } }, orderBy: { endTime: 'asc' } }),
    manager ? db.candidate.findMany({ where: { ...candidateScope, position: { isActive: true }, status: { in: ['NEW', 'IN_PROCESS'] }, interviews: { none: { status: { in: ['SCHEDULED', 'COMPLETED'] } } } }, select: { id: true, name: true, createdAt: true, position: { select: { title: true } } }, orderBy: { createdAt: 'asc' } }) : Promise.resolve([]),
    db.interview.findMany({ where: { ...interviewScope, status: 'SCHEDULED', startTime: { gte: now, lte: nextWeek } }, select: { id: true, title: true, startTime: true, endTime: true, candidate: { select: { name: true } }, position: { select: { title: true } } }, orderBy: { startTime: 'asc' }, take: 5 }),
    db.interview.count({ where: { ...interviewScope, status: 'SCHEDULED', startTime: { gte: now, lte: nextWeek } } }),
  ]);
  const pending = completed.flatMap(interview => {
    const missing = missingFeedback(interview.interviewers, interview.feedbacks);
    if (!missing.length || (!manager && !missing.some(person => person.id === userId))) return [];
    const canSubmit = missing.some(person => person.id === userId);
    return [{ id: interview.id, candidateId: interview.candidate.id, name: interview.candidate.name, position: interview.position.title, kind: 'feedback' as const, detail: `${missing.length} ${missing.length === 1 ? 'interviewer' : 'interviewers'} yet to submit`, href: `/dashboard/interviews/${interview.id}${canSubmit ? '/feedback/new' : ''}`, action: canSubmit ? 'Write feedback' : 'Review interview' }];
  });
  const scheduling = toSchedule.map(candidate => ({ id: candidate.id, candidateId: candidate.id, name: candidate.name, position: candidate.position?.title || 'No position', kind: 'schedule' as const, detail: 'No interview scheduled', href: `/dashboard/interviews/new?candidateId=${candidate.id}`, action: 'Schedule interview' }));
  return { manager, activeCandidates, positions, upcoming, upcomingCount, pendingCount: pending.length, schedulingCount: scheduling.length, attention: [...pending, ...scheduling] };
}

export type HiringDeskData = Awaited<ReturnType<typeof getHiringDesk>>;
