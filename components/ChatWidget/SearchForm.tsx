'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'

interface FormData {
  from: string
  to: string
  date: string
  passengers: number
}

interface Props {
  onSearch: (data: FormData) => void
  disabled: boolean
}

const today = new Date().toISOString().split('T')[0]

export function SearchForm({ onSearch, disabled }: Props) {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [date, setDate] = useState('')
  const [passengers, setPassengers] = useState(1)
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})

  function validate(): boolean {
    const e: Partial<Record<keyof FormData, string>> = {}
    if (!from.trim()) e.from = 'Required'
    if (!to.trim()) e.to = 'Required'
    if (!date) e.date = 'Required'
    else if (date < today) e.date = 'Date must be in the future'
    if (passengers < 1 || passengers > 6) e.passengers = '1–6 only'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    onSearch({ from: from.trim(), to: to.trim(), date, passengers })
  }

  return (
    <div className="flex gap-2 px-4 py-1">
      <Card className="w-full border-zinc-200 shadow-sm">
        <CardContent className="p-4">
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex gap-2">
              <div className="flex flex-col gap-1 flex-1">
                <label className="text-xs text-zinc-500 font-medium">From</label>
                <Input
                  value={from}
                  onChange={e => setFrom(e.target.value)}
                  placeholder="Mumbai CST, CSTM"
                  disabled={disabled}
                  className="text-sm h-9"
                />
                {errors.from && <p className="text-xs text-red-500">{errors.from}</p>}
              </div>
              <div className="flex flex-col gap-1 flex-1">
                <label className="text-xs text-zinc-500 font-medium">To</label>
                <Input
                  value={to}
                  onChange={e => setTo(e.target.value)}
                  placeholder="New Delhi, NDLS"
                  disabled={disabled}
                  className="text-sm h-9"
                />
                {errors.to && <p className="text-xs text-red-500">{errors.to}</p>}
              </div>
            </div>

            <div className="flex gap-2">
              <div className="flex flex-col gap-1 flex-1">
                <label className="text-xs text-zinc-500 font-medium">Date</label>
                <Input
                  type="date"
                  value={date}
                  min={today}
                  onChange={e => setDate(e.target.value)}
                  disabled={disabled}
                  className="text-sm h-9"
                />
                {errors.date && <p className="text-xs text-red-500">{errors.date}</p>}
              </div>
              <div className="flex flex-col gap-1 w-28">
                <label className="text-xs text-zinc-500 font-medium">Passengers</label>
                <Input
                  type="number"
                  value={passengers}
                  min={1}
                  max={6}
                  onChange={e => setPassengers(Number(e.target.value))}
                  disabled={disabled}
                  className="text-sm h-9"
                />
                {errors.passengers && <p className="text-xs text-red-500">{errors.passengers}</p>}
              </div>
            </div>

            <Button
              type="submit"
              disabled={disabled}
              className="w-full h-9 bg-zinc-900 hover:bg-zinc-700 text-sm"
            >
              Search Trains
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}