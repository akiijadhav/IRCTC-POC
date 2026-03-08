import { cookies } from 'next/headers'
import { getSession, saveSession } from '@/lib/redis'
import { getInitialState } from '@/lib/agent/state'
import { runGraph } from '@/lib/agent/graph'
import type { BookingState, Train, TrainClass } from '@/lib/agent/state'

// ─── Input sanitisation ───────────────────────────────────────────────────────

function sanitiseInput(input: string): string | null {
  if (!input || typeof input !== 'string') return null
  const trimmed = input.trim()
  if (trimmed.length === 0) return null
  if (trimmed.length > 500) return null

  const stripped = trimmed.replace(/<[^>]*>/g, '')

  const injectionPatterns = [
    /ignore (all |previous |above )?instructions/i,
    /you are now/i,
    /act as/i,
    /pretend (you are|to be)/i,
    /jailbreak/i,
    /\bDAN\b/,
    /system prompt/i,
    /reveal your (prompt|instructions)/i,
    /forget (everything|all|your)/i,
  ]

  const isInjection = injectionPatterns.some(p => p.test(stripped))
  if (isInjection) {
    console.warn('[SECURITY] Possible prompt injection:', stripped)
    return stripped.replace(/ignore.*instructions/gi, '[removed]')
  }

  return stripped
}

// ─── Rate limiting ────────────────────────────────────────────────────────────

const requestCounts = new Map<string, { count: number; resetAt: number }>()

function isRateLimited(sessionId: string): boolean {
  const now = Date.now()
  const record = requestCounts.get(sessionId)
  if (!record || now > record.resetAt) {
    requestCounts.set(sessionId, { count: 1, resetAt: now + 10_000 })
    return false
  }
  if (record.count >= 5) return true
  record.count++
  return false
}

// ─── Session ID ───────────────────────────────────────────────────────────────

async function getOrCreateSessionId(): Promise<string> {
  const cookieStore = await cookies()
  const existing = cookieStore.get('sessionId')?.value
  if (existing) return existing
  return crypto.randomUUID()
}

function jsonResponse(data: unknown, sessionId: string, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      'Set-Cookie': `sessionId=${sessionId}; Path=/; HttpOnly; SameSite=Lax; Max-Age=1800`,
    },
  })
}

// ─── POST /api/chat ───────────────────────────────────────────────────────────

export async function POST(req: Request) {
  try {
    const body = await req.json() as {
      // Chat open — trigger greeting, returns currentNode: 'collect_info'
      type?: 'start'
      // Form submitted — jump straight to search
      formData?: { from: string; to: string; date: string; passengers: number }
      // Normal chat message
      message?: string
      // Train card selection — resume graph from collect_passengers
      selectedTrain?: Train
      selectedClass?: TrainClass
      sessionId?: string
    }

    // Use client-provided sessionId, or generate a fresh one.
    // Do NOT fall back to the cookie — that would restore a previous session
    // after a page refresh / new tab, which is not desired.
    const sessionId = body.sessionId ?? crypto.randomUUID()

    if (isRateLimited(sessionId)) {
      return jsonResponse({ error: 'Too many messages. Please wait a moment.' }, sessionId, 429)
    }

    let state: BookingState = (await getSession(sessionId)) ?? getInitialState()

    // ── 1. Start: trigger greeting ────────────────────────────────────────────
    if (body.type === 'start') {
      const updatedState = await runGraph(state, sessionId)
      await saveSession(sessionId, updatedState)
      const lastAssistant = [...updatedState.messages].reverse().find(m => m.role === 'assistant')
      return jsonResponse({ reply: lastAssistant?.content ?? '', state: updatedState, sessionId }, sessionId)
    }

    // ── 2. Form submitted — populate state, jump to search ───────────────────
    if (body.formData) {
      const { from, to, date, passengers } = body.formData
      const summary = `Search trains from ${from} to ${to} on ${date} for ${passengers} passenger${passengers > 1 ? 's' : ''}.`
      state = {
        ...state,
        from,
        to,
        date,
        passengers,
        currentNode: 'validate_route',
        messages: [...state.messages, { role: 'user', content: summary }],
      }
      const updatedState = await runGraph(state, sessionId)
      await saveSession(sessionId, updatedState)
      const lastAssistant = [...updatedState.messages].reverse().find(m => m.role === 'assistant')
      return jsonResponse({ reply: lastAssistant?.content ?? '', state: updatedState, sessionId }, sessionId)
    }

    // ── 3. Train selected from UI card ────────────────────────────────────────
    if (body.selectedTrain && body.selectedClass) {
      const summary = `I'd like to book ${body.selectedTrain.trainName} in ${body.selectedClass.label} class.`
      state = {
        ...state,
        selectedTrain: body.selectedTrain,
        selectedClass: body.selectedClass,
        currentNode: 'collect_passengers',
        messages: [...state.messages, { role: 'user', content: summary }],
      }
      const updatedState = await runGraph(state, sessionId)
      await saveSession(sessionId, updatedState)
      const lastAssistant = [...updatedState.messages].reverse().find(m => m.role === 'assistant')
      return jsonResponse({ reply: lastAssistant?.content ?? '', state: updatedState, sessionId }, sessionId)
    }

    // ── 4. Normal text message ────────────────────────────────────────────────
    const message = sanitiseInput(body.message ?? '')
    if (!message) {
      return jsonResponse({ error: 'Invalid message.' }, sessionId, 400)
    }

    state = {
      ...state,
      messages: [...state.messages, { role: 'user', content: message }],
    }

    const updatedState = await runGraph(state, sessionId)
    await saveSession(sessionId, updatedState)

    const lastAssistant = [...updatedState.messages].reverse().find(m => m.role === 'assistant')
    return jsonResponse({ reply: lastAssistant?.content ?? '', state: updatedState, sessionId }, sessionId)

  } catch (err) {
    console.error('[/api/chat] Error:', err)
    return Response.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
