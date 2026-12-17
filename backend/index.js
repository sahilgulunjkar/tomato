import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import mongoose from 'mongoose'
import { connectToMongoDB } from './config/connection.js'
import foodRouter from './routes/foodRouter.js'
import userRouter from './routes/userRouter.js'
import cartRouter from './routes/cartRouter.js'
import orderRouter from './routes/orderRouter.js'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const uploadsDir = path.join(__dirname, 'uploads')
const isVercel = Boolean(process.env.VERCEL)

if (!isVercel) {
    fs.mkdirSync(uploadsDir, { recursive: true })
}

const app = express()
const PORT = process.env.PORT || 4000

// Connect MongoDB eagerly for local server; serverless requests also await it below
connectToMongoDB().catch((err) => {
    console.error("Initial MongoDB connection failed:", err.message || err)
})

// Middlewares
app.use(express.json())

const allowedOrigins = process.env.CORS_ORIGINS
    ? process.env.CORS_ORIGINS.split(',').map((o) => o.trim()).filter(Boolean)
    : null

app.use(cors(
    allowedOrigins
        ? {
            origin: (origin, callback) => {
                if (!origin || allowedOrigins.includes(origin)) {
                    return callback(null, true)
                }
                return callback(new Error('Not allowed by CORS'))
            }
        }
        : undefined
))

app.get('/', (req, res) => {
    res.send("Server API working")
})

// Ensure MongoDB connection is ready before DB-backed routes (essential for serverless cold starts)
const ensureDbConnected = async (req, res, next) => {
    try {
        await connectToMongoDB()
        next()
    } catch (err) {
        next(err)
    }
}

app.get('/health', ensureDbConnected, (req, res) => {
    const dbConnected = mongoose.connection.readyState === 1
    res.status(dbConnected ? 200 : 503).json({
        success: dbConnected,
        db: dbConnected ? 'connected' : 'disconnected',
    })
})

// Routes
app.use('/api/food', ensureDbConnected, foodRouter)
if (!isVercel) {
    app.use('/images', express.static(uploadsDir))
}
app.use('/api/user', ensureDbConnected, userRouter)
app.use('/api/cart', ensureDbConnected, cartRouter)
app.use('/api/order', ensureDbConnected, orderRouter)

// Global error handler (e.g. multer file size / type errors)
app.use((err, req, res, next) => {
    console.error(err)
    res.status(err.status || 400).json({
        success: false,
        message: err.message || 'Server error',
    })
})

if (!isVercel) {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`)
    })
}

export default app