import { Router } from 'express'
import { router as eventsRouter } from './events'
import { router as volunteersRouter } from './volunteers'
import { router as wasteRouter } from './waste'

export const router = Router()

router.use('/events', eventsRouter)
router.use('/volunteers', volunteersRouter)
router.use('/waste', wasteRouter)
