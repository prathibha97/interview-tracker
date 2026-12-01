import { auth } from '@/auth';
import { db } from '@/lib/db';

export async function GET(_request: Request, { params }: { params: Promise<{ positionId: string }> }) {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const { positionId } = await params;
  const position = await db.position.findUnique({ where: { id: positionId }, select: { workflow: { select: { stages: { orderBy: { order: 'asc' } } } } } });
  if (!position) return Response.json({ error: 'Position not found' }, { status: 404 });
  return Response.json(position.workflow?.stages || []);
}
