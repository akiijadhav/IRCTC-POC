'use client'

import { useRef } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { SendHorizontal } from 'lucide-react'

interface Props {
  onSend: (message: string) => void
  disabled: boolean
}

export function InputBar({ onSend, disabled }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleSend() {
    const value = inputRef.current?.value.trim()
    if (!value || disabled) return
    onSend(value)
    if (inputRef.current) inputRef.current.value = ''
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="border-t border-zinc-200 p-3 flex gap-2 items-center bg-white">
      <Input
        ref={inputRef}
        placeholder="Type a message…"
        onKeyDown={handleKeyDown}
        disabled={disabled}
        className="flex-1 rounded-full bg-zinc-50 border-zinc-200 text-sm focus-visible:ring-1"
      />
      <Button
        size="icon"
        onClick={handleSend}
        disabled={disabled}
        className="rounded-full h-9 w-9 shrink-0 bg-zinc-900 hover:bg-zinc-700"
      >
        <SendHorizontal className="h-4 w-4" />
      </Button>
    </div>
  )
}
