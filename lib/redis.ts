import { Redis } from '@upstash/redis'
import type { BookingState } from '@/lib/agent/state'

let redis: Redis | null = null

function getRedis(): Redis {
  if (!redis) {
    redis = Redis.fromEnv()
  }
  return redis
}

export async function getSession(sessionId: string): Promise<BookingState | null> {
  try {
    const data = await getRedis().get(`session:${sessionId}`)
    return data as BookingState | null
  } catch (err) {
    console.error('[Redis] getSession error:', err)
    return null
  }
}

export async function saveSession(sessionId: string, state: BookingState): Promise<void> {
  try {
    await getRedis().set(`session:${sessionId}`, state, { ex: 1800 }) // 30min TTL
  } catch (err) {
    console.error('[Redis] saveSession error:', err)
  }
}

export async function deleteSession(sessionId: string): Promise<void> {
  try {
    await getRedis().del(`session:${sessionId}`)
  } catch (err) {
    console.error('[Redis] deleteSession error:', err)
  }
}
