import { NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/auth'
import { db } from '@/lib/db'

export const runtime = 'nodejs'

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: 'authentication_required' }, { status: 401 })
  const { id } = await context.params
  const result = await db.securityDevice.updateMany({
    where: { id, userId: user.id, revokedAt: null },
    data: { revokedAt: new Date() },
  })
  if (!result.count) return NextResponse.json({ error: 'device_not_found' }, { status: 404 })
  return NextResponse.json({ revoked: true, deviceId: id })
}
