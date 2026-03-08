export interface Train {
  trainNumber: string
  trainName: string
  from: string
  to: string
  departure: string
  arrival: string
  duration: string
  classes: TrainClass[]
  runsOn: string[]
}

export interface TrainClass {
  code: 'SL' | '3A' | '2A' | '1A' | 'CC' | 'EC'
  label: string
  fare: number
  availability: string
}

export interface Passenger {
  name: string
  age: number
  gender: 'M' | 'F' | 'T'
}

export type MessageRole = 'user' | 'assistant' | 'tool'

export interface Message {
  role: MessageRole
  content: string
}

export interface BookingState {
  // Phase 1 — Minimal info to search
  from: string | null
  to: string | null
  date: string | null
  passengers: number | null

  // Phase 2 — Search results shown as UI cards
  searchResults: Train[] | null

  // Phase 3 — User picks from UI (train + class together)
  selectedTrain: Train | null
  selectedClass: TrainClass | null

  // Phase 4 — Contact + passenger details
  passengerDetails: Passenger[] | null
  contactPhone: string | null
  contactEmail: string | null

  // Phase 5 — Booking
  pnr: string | null
  bookingConfirmed: boolean

  // Conversation history
  messages: Message[]

  // Flow control
  currentNode: string
  error: string | null
}

// GraphState is the LangGraph Annotation state — structurally identical to BookingState.
// We alias it here to avoid a circular import between graph.ts and nodes.ts.
export type GraphState = BookingState

export function getInitialState(): BookingState {
  return {
    from: null,
    to: null,
    date: null,
    passengers: null,
    searchResults: null,
    selectedTrain: null,
    selectedClass: null,
    passengerDetails: null,
    contactPhone: null,
    contactEmail: null,
    pnr: null,
    bookingConfirmed: false,
    messages: [],
    currentNode: 'collect_info',
    error: null,
  }
}
