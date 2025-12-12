import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { router as apiRouter } from './routes/api'

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api', apiRouter)

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000
app.listen(PORT, () => {
  console.log(`OceanCoast API server listening on http://localhost:${PORT}`)
})
