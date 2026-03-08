'use client'

import { motion } from 'framer-motion'
import type { BookingState } from '@/lib/agent/state'

interface Props {
  state: BookingState
}

type PassengerWithSeat = {
  name: string
  age: number
  gender: string
  coach?: string
  seat?: number
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return dateStr
  }
}

function TornDivider() {
  return (
    <div className="relative flex items-center my-0 mx-0">
      <div className="absolute -left-5 top-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-white z-10" />
      <div className="absolute -right-5 top-1/2 -translate-y-1/2 h-5 w-5 rounded-full bg-white z-10" />
      <div className="w-full border-t-2 border-dashed border-zinc-200" />
    </div>
  )
}

export function TicketCard({ state }: Props) {
  const train = state.selectedTrain!
  const cls = state.selectedClass!
  const passengers = (state.passengerDetails ?? []) as PassengerWithSeat[]
  const totalFare = cls.fare * (state.passengers ?? 1)

  return (
    <motion.div
      initial={{ y: -16, opacity: 0, rotate: -1 }}
      animate={{ y: 0, opacity: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="w-full px-1"
    >
      <div className="relative bg-white border border-zinc-200 rounded-xl shadow-md overflow-hidden">

        {/* MOCK watermark */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
          aria-hidden
        >
          <span
            className="text-zinc-100 font-black text-6xl tracking-widest"
            style={{ transform: 'rotate(-35deg)' }}
          >
            MOCK
          </span>
        </div>

        {/* Punch hole */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full border-2 border-zinc-200 bg-zinc-50 z-10" />

        <div className="relative z-10 p-4 flex flex-col gap-3">

          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">🚂</span>
              <div>
                <p className="text-xs font-bold tracking-widest text-zinc-500 uppercase">
                  Indian Railways
                </p>
                <p className="text-xs text-green-600 font-semibold">Booking Confirmed</p>
              </div>
            </div>
          </div>

          <TornDivider />

          {/* Route */}
          <div className="flex items-center gap-2">
            <div className="text-center">
              <p className="font-black text-base text-zinc-900 tracking-tight">{train.from}</p>
              <p className="text-xs text-zinc-400">{train.departure}</p>
            </div>
            <div className="flex-1 flex flex-col items-center gap-0.5">
              <div className="w-full flex items-center gap-1">
                <div className="flex-1 border-t border-zinc-300" />
                <span className="text-zinc-400 text-xs">▶</span>
              </div>
              <p className="text-xs text-zinc-400">{train.duration}</p>
            </div>
            <div className="text-center">
              <p className="font-black text-base text-zinc-900 tracking-tight">{train.to}</p>
              <p className="text-xs text-zinc-400">{train.arrival}</p>
            </div>
          </div>

          <p className="text-xs text-zinc-400 text-center -mt-1">{formatDate(state.date!)}</p>

          <TornDivider />

          {/* Train + Class + PNR */}
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div>
              <p className="text-zinc-400 uppercase tracking-wide text-[10px]">Train</p>
              <p className="font-semibold text-zinc-800 leading-tight">{train.trainName}</p>
              <p className="text-zinc-400">#{train.trainNumber}</p>
            </div>
            <div>
              <p className="text-zinc-400 uppercase tracking-wide text-[10px]">Class</p>
              <p className="font-semibold text-zinc-800">{cls.label}</p>
              <p className="text-zinc-400">{cls.code}</p>
            </div>
            <div>
              <p className="text-zinc-400 uppercase tracking-wide text-[10px]">PNR</p>
              <p className="font-mono font-bold text-zinc-900 text-sm tracking-widest">
                {state.pnr}
              </p>
            </div>
          </div>

          <TornDivider />

          {/* Passengers */}
          <div>
            <p className="text-zinc-400 uppercase tracking-wide text-[10px] mb-2">Passengers</p>
            <div className="flex flex-col gap-2">
              {passengers.map((p, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-400 w-4">{i + 1}.</span>
                    <div>
                      <p className="text-xs font-semibold text-zinc-800 uppercase tracking-wide">
                        {p.name}
                      </p>
                      <p className="text-xs text-zinc-400">
                        Age {p.age} · {p.gender === 'M' ? 'Male' : p.gender === 'F' ? 'Female' : 'Other'}
                      </p>
                    </div>
                  </div>
                  {p.coach && (
                    <div className="text-right font-mono text-xs text-zinc-500">
                      <p>Coach {p.coach}</p>
                      <p>Seat {p.seat}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <TornDivider />

          {/* Total fare */}
          <div className="flex items-center justify-between">
            <p className="text-xs text-zinc-400 uppercase tracking-wide">Total Fare</p>
            <p className="font-bold text-base text-zinc-900">
              ₹{totalFare.toLocaleString('en-IN')}
            </p>
          </div>

          {state.contactPhone && (
            <p className="text-xs text-zinc-400 text-center -mt-1">
              Contact: {state.contactPhone}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  )
}
