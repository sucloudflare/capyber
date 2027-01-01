import { NextResponse } from 'next/server'
import { createHash } from 'node:crypto'
import { getSessionUser, rateLimit } from '@/lib/auth'
import { containsForbiddenTelemetry, isSecurityAgentEvent } from '@/lib/security-agent-contract'
import { db } from '@/lib/db'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const MAX_BODY_BYTES = 128 * 1024

/**
 * Safe first gateway boundary. Persistence and device enrollment will be added
 * only after the device model and retention policy are approved.
 */
export async function POST(request: Request) {
  const user = await getSessionUser()
  if (!user) return NextResponse.json({ error: 'authentication_required' }, { status: 401 })

  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'payload_too_large' }, { status: 413 })
  }

  const limit = rateLimit(`security-agent:${user.id}`, 120, 60_000)
  if (!limit.ok) {
    return NextResponse.json({ error: 'rate_limited', retryInSec: limit.retryInSec }, { status: 429 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'invalid_json' }, { status: 400 })
  }

  if (!isSecurityAgentEvent(body)) {
    return NextResponse.json({ error: 'invalid_event_schema' }, { status: 422 })
  }
  if (containsForbiddenTelemetry(body.payload)) {
    return NextResponse.json({ error: 'forbidden_telemetry_field' }, { status: 422 })
  }

  const credential = request.headers.get('x-capyber-device-token')
  if (!credential || credential.length < 32 || credential.length > 512) {
    return NextResponse.json({ error: 'device_credential_required' }, { status: 401 })
  }

  const device = await db.securityDevice.findFirst({
    where: {
      id: body.deviceId,
      userId: user.id,
      revokedAt: null,
      credentialHash: createHash('sha256').update(credential).digest('hex'),
      platform: body.platform,
    },
  })
  if (!device) return NextResponse.json({ error: 'device_not_authorized' }, { status: 403 })

  try {
    await db.securityAgentEvent.create({
      data: {
        eventId: body.eventId,
        deviceId: device.id,
        type: body.type,
        observedAt: new Date(body.observedAt),
        payloadJson: JSON.stringify(body.payload),
      },
    })
  } catch {
    return NextResponse.json({ error: 'duplicate_or_invalid_event' }, { status: 409 })
  }
  await db.securityDevice.update({ where: { id: device.id }, data: { lastSeenAt: new Date() } })
  return NextResponse.json({ accepted: true, eventId: body.eventId, persisted: true })
}
