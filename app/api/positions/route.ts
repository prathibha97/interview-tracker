import { auth } from '@/auth';
import { db } from '@/lib/db';

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const positions = await db.position.findMany({ where: { isActive: true }, orderBy: { title: 'asc' } });
  return Response.json(positions);
}
