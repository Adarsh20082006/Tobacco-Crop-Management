import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import authRouter from './routes/auth.js'

dotenv.config()

const app = express()

const FRONTEND_ORIGIN = (process.env.FRONTEND_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean)

app.use(cors({
    origin: FRONTEND_ORIGIN.length ? FRONTEND_ORIGIN : [/^http:\/\/localhost:\d+$/],
    credentials: true,
}))

app.use(express.json({ limit: '1mb' }))
app.use(cookieParser())

app.get('/api/health', (req, res) => res.json({ ok: true }))

app.use('/api/auth', authRouter)

// Fallback 404
app.use((req, res) => res.status(404).json({ error: 'Not found' }))

export default app
