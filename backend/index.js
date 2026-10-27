import express from 'express'
import cors from 'cors'
import { connectToMongoDB } from './config/connection.js'
import foodRouter from './routes/foodRouter.js'

const app = express()
const PORT = 4000;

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


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})