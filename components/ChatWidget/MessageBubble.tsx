'use client'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import type { Message } from '@/lib/agent/state'

interface Props {
  message: Message
}

export function MessageBubble({ message }: Props) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <Avatar className="h-7 w-7 shrink-0 mt-0.5">
        <AvatarFallback
          className={`text-xs ${
            isUser
              ? 'bg-zinc-900 text-zinc-50'
              : 'bg-blue-600 text-white'
          }`}
        >
          {isUser ? 'You' : '🚆'}
        </AvatarFallback>
      </Avatar>

      <div
        className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
          isUser
            ? 'bg-zinc-900 text-zinc-50 rounded-tr-sm'
            : 'bg-zinc-100 text-zinc-900 rounded-tl-sm'
        }`}
      >
        {message.content}
      </div>
    </div>
  )
}
