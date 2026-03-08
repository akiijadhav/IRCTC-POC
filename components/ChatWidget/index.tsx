'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { MessageList } from './MessageList'
import { InputBar } from './InputBar'
import { SearchForm } from './SearchForm'
import { TrainCard } from './TrainCard'
import type { BookingState, Message, Train, TrainClass } from '@/lib/agent/state'

type ApiResponse = { reply: string; state: BookingState; sessionId: string }

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [bookingState, setBookingState] = useState<BookingState | null>(null)
  const [trainPanelDismissed, setTrainPanelDismissed] = useState(false)
  const greeted = useRef(false)

  const showSearchForm = !isLoading && messages.length > 0 && !bookingState?.from

  const showInputBar =
    !showSearchForm &&
    !!bookingState?.from &&
    !bookingState.bookingConfirmed &&
    bookingState.currentNode === 'collect_passengers'

  // Reset dismissed whenever new search results arrive
  useEffect(() => {
    setTrainPanelDismissed(false)
  }, [bookingState?.searchResults])

  const showTrainPanel =
    !trainPanelDismissed &&
    !!bookingState?.searchResults?.length &&
    !bookingState?.selectedTrain

  // Listen for open-chat event from landing page CTA
  useEffect(() => {
    const handler = () => setOpen(true)
    window.addEventListener('open-chat', handler)
    return () => window.removeEventListener('open-chat', handler)
  }, [])

  // Instant greeting on first open
  useEffect(() => {
    if (open && !greeted.current) {
      greeted.current = true
      setMessages([{
        role: 'assistant',
        content: "Hi! I'm IRCTC Assistant. Where would you like to travel?",
      }])
    }
  }, [open])

  // ── Core API caller ────────────────────────────────────────────────────────
  const callApi = useCallback(async (payload: Record<string, unknown>) => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, sessionId }),
      })

      if (!res.ok) {
        const err = await res.json() as { error?: string }
        setMessages(prev => [
          ...prev,
          { role: 'assistant', content: err.error ?? 'Something went wrong. Please try again.' },
        ])
        return
      }

      const data = await res.json() as ApiResponse
      if (data.sessionId) setSessionId(data.sessionId)
      if (data.state) setBookingState(data.state)
      if (data.reply) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.reply }])
      }
    } catch {
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: 'Network error. Please check your connection.' },
      ])
    } finally {
      setIsLoading(false)
    }
  }, [sessionId])

  // ── Handlers ──────────────────────────────────────────────────────────────
  const sendMessage = useCallback((text: string) => {
    setMessages(prev => [...prev, { role: 'user', content: text }])
    callApi({ message: text })
  }, [callApi])

  const handleFormSearch = useCallback((formData: {
    from: string; to: string; date: string; passengers: number
  }) => {
    const summary = `${formData.from} → ${formData.to} · ${formData.date} · ${formData.passengers} passenger${formData.passengers > 1 ? 's' : ''}`
    setMessages(prev => [...prev, { role: 'user', content: summary }])
    callApi({ formData })
  }, [callApi])

  const handleSelectTrain = useCallback((train: Train, cls: TrainClass) => {
    setTrainPanelDismissed(true)
    const summary = `I'll take ${train.trainName} in ${cls.label} (₹${cls.fare.toLocaleString('en-IN')})`
    setMessages(prev => [...prev, { role: 'user', content: summary }])
    callApi({ selectedTrain: train, selectedClass: cls })
  }, [callApi])

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat panel — always in DOM so state is preserved; visibility toggled via CSS */}
      <div
        className={`w-96 h-[55vh] bg-white rounded-2xl shadow-2xl border border-zinc-200 flex flex-col overflow-hidden transition-all duration-200 origin-bottom-right ${
          open
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-zinc-200 shrink-0 flex items-center gap-2 text-base font-semibold">
          <span>🚆</span>
          <span>IRCTC Assistant</span>
          {bookingState?.from && (
            <Button
              variant="ghost"
              size="sm"
              className="ml-auto text-xs text-zinc-400 hover:text-zinc-900 h-7 px-2"
              onClick={() => {
                setBookingState(null)
                setTrainPanelDismissed(false)
                setSessionId(null)
                setMessages([{
                  role: 'assistant',
                  content: "Hi! I'm IRCTC Assistant. Where would you like to travel?",
                }])
              }}
            >
              New Search
            </Button>
          )}
        </div>

        {/* Train selection panel — overlays the chat */}
        {showTrainPanel && bookingState?.searchResults ? (
          <div className="flex flex-col flex-1 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-100 shrink-0">
              <div>
                <p className="text-sm font-semibold text-zinc-900">Select a Train</p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {bookingState.searchResults.length} trains · tap a class to book
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTrainPanelDismissed(true)}
                className="h-8 w-8 p-0 text-zinc-400 hover:text-zinc-900"
              >
                ✕
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {bookingState.searchResults.map(train => (
                <TrainCard
                  key={train.trainNumber}
                  train={train}
                  onSelect={handleSelectTrain}
                  disabled={isLoading}
                  date={bookingState.date}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col flex-1 overflow-hidden">
            <MessageList
              messages={messages}
              isLoading={isLoading}
              bookingState={bookingState}
            />

            {/* Re-open train panel if user dismissed it */}
            {trainPanelDismissed && bookingState?.searchResults?.length && !bookingState.selectedTrain && (
              <div className="px-4 pb-3 shrink-0">
                <Button
                  variant="outline"
                  className="w-full text-sm"
                  onClick={() => setTrainPanelDismissed(false)}
                >
                  View {bookingState.searchResults.length} Trains →
                </Button>
              </div>
            )}

            {showSearchForm && (
              <SearchForm onSearch={handleFormSearch} disabled={isLoading} />
            )}
            {showInputBar && (
              <InputBar onSend={sendMessage} disabled={isLoading} />
            )}
          </div>
        )}
      </div>

      <button
        onClick={() => setOpen(prev => !prev)}
        className="rounded-full h-14 w-14 shadow-lg bg-zinc-900 hover:bg-zinc-700 text-2xl flex items-center justify-center cursor-pointer border-0 outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
        aria-label="Open train booking assistant"
      >
        🚆
      </button>
    </div>
  )
}
