import express from 'express'
import { addFood, listFood, removeFood } from '../controller/food.js'
import adminAuthMiddleware from '../middleware/adminAuth.js'
import multer from 'multer'

const foodRouter = express.Router()

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 4 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (!file.mimetype || !file.mimetype.startsWith('image/')) {
            return cb(new Error('Only image files are allowed'))
        }
        cb(null, true)
    }
})

foodRouter.get('/list', listFood)
foodRouter.post('/add', adminAuthMiddleware, upload.single('image'), addFood)
foodRouter.post('/remove', adminAuthMiddleware, removeFood)
foodRouter.delete('/remove', adminAuthMiddleware, removeFood)

export default foodRouter