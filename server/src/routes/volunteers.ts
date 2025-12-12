import { Router } from 'express'
import { PrismaClient } from '@prisma/client'
import { z } from 'zod'

const prisma = new PrismaClient()
export const router = Router()

const volunteerSchema = z.object({
  name: z.string().min(1),
  points: z.number().int().nonnegative().default(0),
  level: z.number().int().nonnegative().default(1),
  badges: z.array(z.string()).default([]),
  eventsAttended: z.number().int().nonnegative().default(0),
  wasteCollected: z.number().nonnegative().default(0),
  rank: z.number().int().nonnegative().default(0)
})

router.get('/', async (_req, res) => {
  const volunteers = await prisma.volunteer.findMany({ orderBy: { points: 'desc' }, include: { badges: true } })
  const result = volunteers.map((v) => ({
    ...v,
    badges: v.badges.map((b) => b.name)
  }))
  res.json(result)
})

router.post('/', async (req, res) => {
  const parsed = volunteerSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json(parsed.error.format())
  const v = parsed.data
  const created = await prisma.volunteer.create({
    data: {
      name: v.name,
      points: v.points,
      level: v.level,
      eventsAttended: v.eventsAttended,
      wasteCollected: v.wasteCollected,
      rank: v.rank,
      badges: { create: (v.badges ?? []).map((name) => ({ name })) }
    },
    include: { badges: true }
  })
  res.status(201).json({
    ...created,
    badges: created.badges.map((b) => b.name)
  })
})

router.put('/:id', async (req, res) => {
  const { id } = req.params
  const parsed = volunteerSchema.partial().safeParse(req.body)
  if (!parsed.success) return res.status(400).json(parsed.error.format())
  const v = parsed.data

  if (v.badges !== undefined) {
    await prisma.badge.deleteMany({ where: { volunteerId: id } })
    await prisma.badge.createMany({ data: (v.badges ?? []).map((name) => ({ name, volunteerId: id })) })
  }

  const updated = await prisma.volunteer.update({
    where: { id },
    data: {
      ...(v.name && { name: v.name }),
      ...(v.points !== undefined && { points: v.points }),
      ...(v.level !== undefined && { level: v.level }),
      ...(v.eventsAttended !== undefined && { eventsAttended: v.eventsAttended }),
      ...(v.wasteCollected !== undefined && { wasteCollected: v.wasteCollected }),
      ...(v.rank !== undefined && { rank: v.rank })
    },
    include: { badges: true }
  })
  res.json({
    ...updated,
    badges: updated.badges.map((b) => b.name)
  })
})

router.delete('/:id', async (req, res) => {
  const { id } = req.params
  await prisma.volunteer.delete({ where: { id } })
  res.status(204).end()
})
