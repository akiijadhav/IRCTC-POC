'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import type { Train, TrainClass } from '@/lib/agent/state'

interface Props {
  train: Train
  onSelect: (train: Train, cls: TrainClass) => void
  disabled: boolean
  date?: string | null
}

const DAY_ABBREVS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function runsOnDate(runsOn: string[], dateStr: string | null | undefined): boolean {
  if (!dateStr || runsOn.length === 0) return true
  const day = DAY_ABBREVS[new Date(dateStr).getDay()]
  return runsOn.includes(day)
}

function availabilityVariant(availability: string): string {
  if (availability.startsWith('AVAILABLE')) return 'bg-green-100 text-green-700 border-green-200'
  if (availability.startsWith('RAC')) return 'bg-yellow-100 text-yellow-700 border-yellow-200'
  return 'bg-red-100 text-red-700 border-red-200'
}

export function TrainCard({ train, onSelect, disabled, date }: Props) {
  const operatesOnDate = runsOnDate(train.runsOn, date)
  return (
    <Card className="w-full border-zinc-200 shadow-sm overflow-hidden">
      <CardContent className="p-0">
        {/* Train header */}
        <div className="px-4 py-3 bg-zinc-50 border-b border-zinc-100">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-semibold text-sm text-zinc-900 leading-tight">
                {train.trainName}
              </p>
              <p className="text-xs text-zinc-500 mt-0.5">#{train.trainNumber}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs text-zinc-400">{train.runsOn.join(' · ')}</p>
              {!operatesOnDate && (
                <p className="text-xs font-medium text-red-500 mt-0.5">Not on this date</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2 text-sm">
            <span className="font-medium text-zinc-800">{train.departure}</span>
            <span className="flex-1 border-t border-dashed border-zinc-300 mx-1" />
            <span className="text-xs text-zinc-400">{train.duration}</span>
            <span className="flex-1 border-t border-dashed border-zinc-300 mx-1" />
            <span className="font-medium text-zinc-800">{train.arrival}</span>
          </div>

          <div className="flex justify-between text-xs text-zinc-400 mt-0.5">
            <span>{train.from}</span>
            <span>{train.to}</span>
          </div>
        </div>

        {/* Class rows */}
        <div className="divide-y divide-zinc-100">
          {train.classes.map((cls) => (
            <div
              key={cls.code}
              className="flex items-center gap-3 px-4 py-2.5"
            >
              <div className="w-16 shrink-0">
                <p className="text-xs font-medium text-zinc-700">{cls.label}</p>
                <p className="text-xs text-zinc-400">{cls.code}</p>
              </div>

              <div className="w-16 shrink-0">
                <p className="text-sm font-semibold text-zinc-900">
                  ₹{cls.fare.toLocaleString('en-IN')}
                </p>
              </div>

              <div className="flex-1">
                <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium border ${availabilityVariant(cls.availability)}`}>
                  {cls.availability}
                </span>
              </div>

              <Button
                size="sm"
                variant="outline"
                disabled={disabled || !operatesOnDate}
                onClick={() => onSelect(train, cls)}
                className="h-7 text-xs px-3 shrink-0 border-zinc-300 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 disabled:opacity-40"
              >
                Select
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}