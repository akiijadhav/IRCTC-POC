'use client'

import { useEffect, useRef } from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { MessageBubble } from './MessageBubble'
import { TicketCard } from './TicketCard'
import type { Message, BookingState } from '@/lib/agent/state'

interface Props {
  messages: Message[]
  isLoading: boolean
  bookingState: BookingState | null
}

export function MessageList({ messages, isLoading, bookingState }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, isLoading, bookingState?.bookingConfirmed])

  const visible = messages.filter(m => m.role === 'user' || m.role === 'assistant')

  return (
    <div ref={containerRef} className="flex-1 overflow-y-auto min-h-0 px-4">
      <div className="flex flex-col gap-4 py-4">
        {visible.length === 0 && !isLoading && (
          <p className="text-center text-xs text-zinc-400 mt-8">
            Ask me to book a train ticket!
          </p>
        )}

        {visible.map((msg, i) => (
          <MessageBubble key={i} message={msg} />
        ))}

        {isLoading && (
          <div className="flex gap-2">
            <Skeleton className="h-7 w-7 rounded-full shrink-0" />
            <div className="flex flex-col gap-1.5 mt-1">
              <Skeleton className="h-3 w-40 rounded-full" />
              <Skeleton className="h-3 w-28 rounded-full" />
            </div>
          </div>
        )}

        {bookingState?.bookingConfirmed && bookingState.pnr && (
          <TicketCard state={bookingState} />
        )}
      </div>
    </div>
  )
}
