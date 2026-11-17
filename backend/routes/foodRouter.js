import express from 'express'
import { addFood, listFood, removeFood } from '../controller/food.js'
import multer from 'multer'

const foodRouter = express.Router()

// Disk storage using multer
const storage = multer.diskStorage({
    destination: 'uploads',
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}` + file.originalname)
    }
})
const upload = multer({ storage })

foodRouter.get('/list', listFood)
foodRouter.post('/add', upload.single('image'), addFood)
foodRouter.post('/remove', removeFood)
foodRouter.delete('/remove', removeFood)

export default foodRouter