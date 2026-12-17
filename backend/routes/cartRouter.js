import express from 'express'
import { addToCart, removeFromCart, getCart } from '../controller/cart.js'
import authMiddleware from '../middleware/auth.js'

const cartRouter = express.Router()

cartRouter.post('/add', authMiddleware, addToCart)
cartRouter.post('/remove', authMiddleware, removeFromCart)
cartRouter.get('/get', authMiddleware, getCart)
cartRouter.post('/get', authMiddleware, getCart)

export default cartRouter