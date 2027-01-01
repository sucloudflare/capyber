import { createHash, randomBytes } from 'node:crypto'
import { NextResponse } from 'next/server'
import { getSessionUser, rateLimit } from '@/lib/auth'
import { db } from '@/lib/db'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const platforms = new Set(['windows', 'linux'])

function hashCredential(value: string) {
  return createHash('sha256').update(value).digest('hex')
}

export async function GET() {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: 'authentication_required' }, { status: 401 })
  const devices = await db.securityDevice.findMany({
    where: { userId: user.id },
    orderBy: { enrolledAt: 'desc' },
    select: { id: true, name: true, platform: true, enrolledAt: true, revokedAt: true, lastSeenAt: true },
  })
  return NextResponse.json({ devices })
}

export async function POST(request: Request) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: 'authentication_required' }, { status: 401 })
  const limit = rateLimit(`security-agent-enroll:${user.id}`, 10, 60 * 60_000)
  if (!limit.ok) return NextResponse.json({ error: 'rate_limited', retryInSec: limit.retryInSec }, { status: 429 })

  let body: unknown
  try { body = await request.json() } catch { return NextResponse.json({ error: 'invalid_json' }, { status: 400 }) }
  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'invalid_request' }, { status: 422 })
  const input = body as Record<string, unknown>
  const name = typeof input.name === 'string' ? input.name.trim() : ''
  const platform = typeof input.platform === 'string' ? input.platform : ''
  if (name.length < 1 || name.length > 80 || !platforms.has(platform)) {
    return NextResponse.json({ error: 'name_and_platform_required' }, { status: 422 })
  }

  const activeCount = await db.securityDevice.count({ where: { userId: user.id, revokedAt: null } })
  if (activeCount >= 50) return NextResponse.json({ error: 'device_limit_reached' }, { status: 409 })

  const token = `capy_${randomBytes(48).toString('base64url')}`
  const device = await db.securityDevice.create({
    data: { userId: user.id, name, platform, credentialHash: hashCredential(token) },
    select: { id: true, name: true, platform: true, enrolledAt: true },
  })
  return NextResponse.json({ device, token, warning: 'Store this token securely. It will not be shown again.' }, { status: 201 })
}
