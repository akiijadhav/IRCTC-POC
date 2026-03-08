# IRCTC Booking Assistant — POC

An AI-powered train ticket booking assistant for Indian Railways, built as a proof-of-concept. Users interact with a floating chat widget that guides them from route search to confirmed booking entirely within a conversation.

## Demo flow

1. Fill the search form (origin, destination, date, passengers)
2. AI validates the route via Claude, then searches for trains
3. Browse train cards with class-wise availability and fares
4. Select a class — AI collects passenger details via chat
5. Booking confirmed — PNR ticket card appears in the chat

## Tech stack

| Layer | Tech |
|---|---|
| Framework | Next.js 15 (App Router) |
| AI / Orchestration | Claude Sonnet 4.6 + LangGraph |
| Session store | Upstash Redis |
| UI | Tailwind CSS v4 + shadcn/ui |
| Language | TypeScript |

## Key features

- **AI route validation** — Claude checks both stations are real Indian Railways stops before searching
- **Day-of-week awareness** — trains not running on the selected date are marked and blocked
- **Multi-passenger chat** — collects name, age, and berth preference for each traveller naturally
- **Session isolation** — each page load starts a fresh session; no stale bookings across tabs
- **Prompt injection guard** — sanitises user input and resists persona-hijacking attempts

## Project structure

```
app/
  page.tsx              # Landing page
  api/chat/route.ts     # POST /api/chat — session + graph orchestration
components/
  ChatWidget/           # Floating chat UI (widget, messages, forms, cards)
lib/
  agent/
    graph.ts            # LangGraph StateGraph definition
    nodes.ts            # Claude-powered nodes (validate, search, collect, book)
    state.ts            # BookingState type
  redis.ts              # Upstash session helpers
```

## Running locally

```bash
# Install dependencies
pnpm install

# Set environment variables (copy and fill in)
cp .env.example .env.local

# Start dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) and click the train icon bottom-right.

## Environment variables

```
ANTHROPIC_API_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```
