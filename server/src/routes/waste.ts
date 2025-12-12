import { Router } from 'express'
import { PrismaClient } from '@prisma/client'
import { z } from 'zod'

const prisma = new PrismaClient()
export const router = Router()

const wasteSchema = z.object({
  type: z.string().min(1),
  quantity: z.number().int().nonnegative(),
  weight: z.number().nonnegative(),
  location: z.string().min(1),
  date: z.string().datetime().or(z.string()),
  volunteerId: z.string().uuid().optional()
})

router.get('/', async (_req, res) => {
  const waste = await prisma.wasteRecord.findMany({ orderBy: { date: 'desc' } })
  res.json(waste)
})

router.post('/', async (req, res) => {
  const parsed = wasteSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json(parsed.error.format())
  const w = parsed.data
  const created = await prisma.wasteRecord.create({
    data: {
      type: w.type,
      quantity: w.quantity,
      weight: w.weight,
      location: w.location,
      date: new Date(w.date),
      volunteerId: w.volunteerId ?? null
    }
  })
  res.status(201).json(created)
})

router.delete('/:id', async (req, res) => {
  const { id } = req.params
  await prisma.wasteRecord.delete({ where: { id } })
  res.status(204).end()
})
