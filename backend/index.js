import express from 'express'
import cors from 'cors'
import { connectToMongoDB } from './config/connection.js'
import foodRouter from './routes/foodRouter.js'
import userRouter from './routes/userRouter.js'
import cartRouter from './routes/cartRouter.js'
import dotenv from 'dotenv'
import orderRouter from './routes/orderRouter.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000;

// Connect MongoDB
connectToMongoDB()



// Middlewares
app.use(express.json())
app.use(cors())


app.get('/', (req, res) => {
    res.send("Server API working")
})


// Routes
app.use('/api/food', foodRouter)
app.use('/images', express.static('uploads'))
app.use('/api/user', userRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})