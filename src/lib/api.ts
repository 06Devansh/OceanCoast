export type EventStatus = 'upcoming' | 'ongoing' | 'completed'

export interface EventDto {
  id: string
  title: string
  date: string
  time: string | null
  location: string
  volunteers: number
  maxVolunteers: number
  tools: string[]
  description: string
  status: EventStatus
}

export interface CreateEventInput {
  title: string
  date: string
  time?: string
  location: string
  volunteers?: number
  maxVolunteers: number
  tools?: string[]
  description: string
  status: EventStatus
}

export interface VolunteerDto {
  id: string
  name: string
  points: number
  level: number
  badges: string[]
  eventsAttended: number
  wasteCollected: number
  rank: number
}

export interface WasteDto {
  id: string
  type: string
  quantity: number
  weight: number
  location: string
  date: string
  volunteerId?: string | null
}

const get = async <T>(path: string): Promise<T> => {
  const res = await fetch(path)
  if (!res.ok) throw new Error(`GET ${path} failed`)
  return res.json()
}

const post = async <T>(path: string, body: unknown): Promise<T> => {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  if (!res.ok) throw new Error(`POST ${path} failed`)
  return res.json()
}

export const api = {
  getEvents: () => get<EventDto[]>('/api/events'),
  createEvent: (input: CreateEventInput) => post<EventDto>('/api/events', input),
  getVolunteers: () => get<VolunteerDto[]>('/api/volunteers'),
  getWaste: () => get<WasteDto[]>('/api/waste'),
  createWaste: (input: Omit<WasteDto, 'id'>) => post<WasteDto>('/api/waste', input)
}
