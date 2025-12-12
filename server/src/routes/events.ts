import { Router } from 'express'
import { PrismaClient } from '@prisma/client'
import { z } from 'zod'

const prisma = new PrismaClient()
export const router = Router()

const eventSchema = z.object({
  title: z.string().min(1),
  date: z.string().datetime().or(z.string()),
  time: z.string().optional(),
  location: z.string().min(1),
  volunteers: z.number().int().nonnegative().default(0),
  maxVolunteers: z.number().int().positive(),
  tools: z.array(z.string()).optional(),
  description: z.string().min(1),
  status: z.enum(['upcoming', 'ongoing', 'completed'])
})

router.get('/', async (_req, res) => {
  const events = await prisma.event.findMany({ orderBy: { date: 'asc' }, include: { tools: true } })
  const result = events.map((e) => ({
    ...e,
    tools: e.tools.map((t) => t.name)
  }))
  res.json(result)
})

router.post('/', async (req, res) => {
  const parsed = eventSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json(parsed.error.format())
  const data = parsed.data
  const created = await prisma.event.create({
    data: {
      title: data.title,
      date: new Date(data.date),
      time: data.time ?? null,
      location: data.location,
      volunteers: data.volunteers,
      maxVolunteers: data.maxVolunteers,
      description: data.description,
      status: data.status,
      tools: {
        create: (data.tools ?? []).map((name) => ({ name }))
      }
    },
    include: { tools: true }
  })
  res.status(201).json({
    ...created,
    tools: created.tools.map((t) => t.name)
  })
})

router.put('/:id', async (req, res) => {
  const { id } = req.params
  const parsed = eventSchema.partial().safeParse(req.body)
  if (!parsed.success) return res.status(400).json(parsed.error.format())
  const data = parsed.data
  // tools update: replace all tools if provided
  if (data.tools !== undefined) {
    await prisma.tool.deleteMany({ where: { eventId: id } })
    await prisma.tool.createMany({
      data: (data.tools ?? []).map((name) => ({ name, eventId: id }))
    })
  }

  const updated = await prisma.event.update({
    where: { id },
    data: {
      ...(data.title && { title: data.title }),
      ...(data.date && { date: new Date(data.date) }),
      ...(data.time !== undefined && { time: data.time ?? null }),
      ...(data.location && { location: data.location }),
      ...(data.volunteers !== undefined && { volunteers: data.volunteers }),
      ...(data.maxVolunteers !== undefined && { maxVolunteers: data.maxVolunteers }),
      ...(data.description && { description: data.description }),
      ...(data.status && { status: data.status })
    },
    include: { tools: true }
  })
  res.json({
    ...updated,
    tools: updated.tools.map((t) => t.name)
  })
})

router.delete('/:id', async (req, res) => {
  const { id } = req.params
  await prisma.event.delete({ where: { id } })
  res.status(204).end()
})
