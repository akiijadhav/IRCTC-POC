import { StateGraph, Annotation, START, END } from '@langchain/langgraph'
import type { BookingState, Train, TrainClass, Passenger, Message, GraphState } from './state'
import {
  validateRouteNode,
  collectInfoNode,
  searchTrainsNode,
  collectPassengersNode,
  mockBookingNode,
} from './nodes'

// ─── LangGraph State Schema ───────────────────────────────────────────────────

const BookingAnnotation = Annotation.Root({
  from: Annotation<string | null>({ default: () => null, reducer: (_, b) => b }),
  to: Annotation<string | null>({ default: () => null, reducer: (_, b) => b }),
  date: Annotation<string | null>({ default: () => null, reducer: (_, b) => b }),
  passengers: Annotation<number | null>({ default: () => null, reducer: (_, b) => b }),
  searchResults: Annotation<Train[] | null>({ default: () => null, reducer: (_, b) => b }),
  selectedTrain: Annotation<Train | null>({ default: () => null, reducer: (_, b) => b }),
  selectedClass: Annotation<TrainClass | null>({ default: () => null, reducer: (_, b) => b }),
  passengerDetails: Annotation<Passenger[] | null>({ default: () => null, reducer: (_, b) => b }),
  contactPhone: Annotation<string | null>({ default: () => null, reducer: (_, b) => b }),
  contactEmail: Annotation<string | null>({ default: () => null, reducer: (_, b) => b }),
  pnr: Annotation<string | null>({ default: () => null, reducer: (_, b) => b }),
  bookingConfirmed: Annotation<boolean>({ default: () => false, reducer: (_, b) => b }),
  messages: Annotation<Message[]>({
    default: () => [],
    reducer: (existing, incoming) => [...existing, ...incoming],
  }),
  currentNode: Annotation<string>({ default: () => 'collect_info', reducer: (_, b) => b }),
  error: Annotation<string | null>({ default: () => null, reducer: (_, b) => b }),
})

// ─── Dispatch node ────────────────────────────────────────────────────────────
// LangGraph always starts from START. This dispatch node reads state.currentNode
// (set by the API route before invoking) and routes to the right phase.
// This is the key fix: no more restarting at collect_info on every request.

async function dispatchNode(_state: GraphState): Promise<Partial<GraphState>> {
  return {} // no-op — just a routing hub
}

function dispatchRouter(state: GraphState): string {
  switch (state.currentNode) {
    case 'validate_route':     return 'validate_route'
    case 'search_trains':      return 'search_trains'
    case 'collect_passengers': return 'collect_passengers'
    case 'mock_booking':       return 'mock_booking'
    case 'confirmed':          return '__end__'
    default:                   return 'collect_info'
  }
}

function afterValidateRouter(state: GraphState): string {
  return state.currentNode === 'search_trains' ? 'search_trains' : 'collect_info'
}

// After collect_passengers: proceed to mock_booking if Claude triggered it,
// otherwise end and wait for the next user message.
function afterPassengersRouter(state: GraphState): string {
  return state.currentNode === 'mock_booking' ? 'mock_booking' : '__end__'
}

// ─── Build the graph ──────────────────────────────────────────────────────────

const graph = new StateGraph(BookingAnnotation)
  .addNode('dispatch',           dispatchNode)
  .addNode('validate_route',     validateRouteNode)
  .addNode('collect_info',       collectInfoNode)
  .addNode('search_trains',      searchTrainsNode)
  .addNode('collect_passengers', collectPassengersNode)
  .addNode('mock_booking',       mockBookingNode)

  .addEdge(START, 'dispatch')

  .addConditionalEdges('dispatch', dispatchRouter, {
    validate_route:     'validate_route',
    collect_info:       'collect_info',
    search_trains:      'search_trains',
    collect_passengers: 'collect_passengers',
    mock_booking:       'mock_booking',
    __end__:            END,
  })

  .addConditionalEdges('validate_route', afterValidateRouter, {
    search_trains: 'search_trains',
    collect_info:  'collect_info',
  })

  // collect_info → always END (greeting is hardcoded in UI, this is a fallback)
  .addEdge('collect_info', END)

  // search_trains → always END (train modal opens on client when searchResults arrive)
  .addEdge('search_trains', END)

  // collect_passengers → mock_booking if all done, else END and wait for next message
  .addConditionalEdges('collect_passengers', afterPassengersRouter, {
    mock_booking: 'mock_booking',
    __end__:      END,
  })

  .addEdge('mock_booking', END)

// No MemorySaver needed — Redis is our persistence layer.
// Each invocation is stateless; state comes in from Redis and goes back to Redis.
export const compiledGraph = graph.compile()

// ─── Public runner ────────────────────────────────────────────────────────────

export async function runGraph(state: BookingState, sessionId: string): Promise<BookingState> {
  const config = { configurable: { thread_id: sessionId } }
  const result = await compiledGraph.invoke(state as GraphState, config)
  return result as BookingState
}
