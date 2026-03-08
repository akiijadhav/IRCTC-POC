import type { Train, TrainClass } from '@/lib/agent/state'

const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST ?? 'indian-railway-irctc.p.rapidapi.com'

// Basic check — rejects obviously non-Indian inputs (countries, continents, etc.)
const NON_INDIAN = [
  'usa', 'us', 'uk', 'china', 'pakistan', 'america', 'england', 'france',
  'germany', 'australia', 'canada', 'japan', 'russia', 'dubai', 'uae',
  'singapore', 'europe', 'africa', 'asia',
]

function isLikelyIndianStation(name: string): boolean {
  const lower = name.toLowerCase().replace(/[^a-z]/g, '')
  return !NON_INDIAN.includes(lower)
}

// Mock data for fallback / dev without RapidAPI key
function getMockTrains(from: string, to: string, date: string): Train[] {
  if (!isLikelyIndianStation(from) || !isLikelyIndianStation(to)) return []
  const classes: TrainClass[] = [
    { code: 'SL', label: 'Sleeper', fare: 450, availability: 'AVAILABLE 42' },
    { code: '3A', label: '3rd AC', fare: 1250, availability: 'AVAILABLE 18' },
    { code: '2A', label: '2nd AC', fare: 1850, availability: 'WL 3' },
    { code: '1A', label: '1st AC', fare: 3100, availability: 'AVAILABLE 6' },
  ]

  return [
    {
      trainNumber: '12951',
      trainName: 'Rajdhani Express',
      from: from.toUpperCase(),
      to: to.toUpperCase(),
      departure: '06:00',
      arrival: '14:30',
      duration: '8h 30m',
      classes,
      runsOn: ['Mon', 'Wed', 'Fri', 'Sat'],
    },
    {
      trainNumber: '12953',
      trainName: 'August Kranti Express',
      from: from.toUpperCase(),
      to: to.toUpperCase(),
      departure: '17:40',
      arrival: '10:55',
      duration: '17h 15m',
      classes: [
        { code: 'SL', label: 'Sleeper', fare: 380, availability: 'AVAILABLE 120' },
        { code: '3A', label: '3rd AC', fare: 995, availability: 'RAC 4' },
        { code: '2A', label: '2nd AC', fare: 1450, availability: 'AVAILABLE 12' },
      ],
      runsOn: ['Tue', 'Thu', 'Sun'],
    },
    {
      trainNumber: '22691',
      trainName: 'Rajdhani Express (Daily)',
      from: from.toUpperCase(),
      to: to.toUpperCase(),
      departure: '22:00',
      arrival: '08:35',
      duration: '10h 35m',
      classes: [
        { code: '3A', label: '3rd AC', fare: 1340, availability: 'AVAILABLE 5' },
        { code: '2A', label: '2nd AC', fare: 1990, availability: 'AVAILABLE 2' },
        { code: '1A', label: '1st AC', fare: 3350, availability: 'WL 1' },
      ],
      runsOn: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
  ]
}

// Transform RapidAPI response into our Train type
function transformRapidApiResponse(data: Record<string, unknown>): Train[] {
  try {
    // RapidAPI response shape varies — adjust parsing as needed
    const trains = (data as { body?: { trains?: unknown[] } })?.body?.trains ?? []
    return (trains as Record<string, unknown>[]).map((t: Record<string, unknown>) => ({
      trainNumber: String(t.train_no ?? ''),
      trainName: String(t.train_name ?? ''),
      from: String(t.from_stn_code ?? ''),
      to: String(t.to_stn_code ?? ''),
      departure: String(t.from_time ?? ''),
      arrival: String(t.to_time ?? ''),
      duration: String(t.duration ?? ''),
      classes: ((t.class_type as string[]) ?? []).map((cls: string) => ({
        code: cls as TrainClass['code'],
        label: classCodeToLabel(cls),
        fare: 0, // availability endpoint needed for fares
        availability: 'Check availability',
      })),
      runsOn: parseRunsOn(t.running_days as string ?? ''),
    }))
  } catch {
    return []
  }
}

function classCodeToLabel(code: string): string {
  const map: Record<string, string> = {
    SL: 'Sleeper',
    '3A': '3rd AC',
    '2A': '2nd AC',
    '1A': '1st AC',
    CC: 'Chair Car',
    EC: 'Executive Chair',
  }
  return map[code] ?? code
}

function parseRunsOn(days: string): string[] {
  const dayMap: Record<string, string> = {
    '1': 'Mon', '2': 'Tue', '3': 'Wed',
    '4': 'Thu', '5': 'Fri', '6': 'Sat', '7': 'Sun',
  }
  return days.split('').filter(d => dayMap[d]).map(d => dayMap[d])
}

export async function searchTrains(from: string, to: string, date: string): Promise<Train[]> {
  // Fall back to mock if no API key
  if (!RAPIDAPI_KEY) {
    console.warn('[Railways] No RAPIDAPI_KEY — using mock data')
    return getMockTrains(from, to, date)
  }

  try {
    const url = `https://${RAPIDAPI_HOST}/api/trains/search?fromStation=${encodeURIComponent(from)}&toStation=${encodeURIComponent(to)}&date=${encodeURIComponent(date)}`
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'X-RapidAPI-Key': RAPIDAPI_KEY,
        'X-RapidAPI-Host': RAPIDAPI_HOST,
      },
      signal: AbortSignal.timeout(8000),
    })

    if (!response.ok) {
      console.warn(`[Railways] API returned ${response.status} — falling back to mock`)
      return getMockTrains(from, to, date)
    }

    const data = await response.json()
    const trains = transformRapidApiResponse(data)

    if (trains.length === 0) {
      console.warn('[Railways] API returned 0 trains — falling back to mock')
      return getMockTrains(from, to, date)
    }

    return trains
  } catch (err) {
    console.error('[Railways] searchTrains error:', err)
    return getMockTrains(from, to, date)
  }
}

export async function checkAvailability(
  trainNumber: string,
  travelClass: string,
  date: string
): Promise<string> {
  if (!RAPIDAPI_KEY) {
    const statuses = ['AVAILABLE 12', 'WL 5', 'RAC 2', 'AVAILABLE 28']
    return statuses[Math.floor(Math.random() * statuses.length)]
  }

  try {
    const url = `https://${RAPIDAPI_HOST}/api/trains/availability?trainNo=${trainNumber}&class=${travelClass}&date=${date}`
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'X-RapidAPI-Key': RAPIDAPI_KEY,
        'X-RapidAPI-Host': RAPIDAPI_HOST,
      },
      signal: AbortSignal.timeout(8000),
    })

    if (!response.ok) return 'AVAILABLE 12'

    const data = await response.json() as { body?: { availability?: string } }
    return data?.body?.availability ?? 'AVAILABLE 12'
  } catch {
    return 'AVAILABLE 12'
  }
}
