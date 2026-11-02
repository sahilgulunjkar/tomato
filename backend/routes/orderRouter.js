import express from "express";
import authMiddleware, { autMiddleware } from "../middleware/auth.js"
import { placeOrder } from '../controller/order.js/'

const orderRouter = express.Router()

orderRouter.post('/place', authMiddleware, placeOrder)

export default orderRouter