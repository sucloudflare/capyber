import { NextResponse } from 'next/server'
import { getSessionUser, rateLimit } from '@/lib/auth'
import { containsForbiddenTelemetry, isSecurityAgentEvent } from '@/lib/security-agent-contract'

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

  return NextResponse.json({ accepted: true, eventId: body.eventId, persisted: false })
}
