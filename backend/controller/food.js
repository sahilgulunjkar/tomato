import foodModel from "../models/food.js";
import fs from 'fs';


// POST api/food/add
const addFood = async(req, res) => {
    let image_file = req.file.filename

    const food = new foodModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        image: image_file,
        category: req.body.category,
    })

    try {
        await food.save()
        res.json({success: true, message: "Food added successfully"})
    }
    catch (error) {
        console.log(error)
        res.json({success: false, message: "Error adding food"})
    }
}

// GET api/food/list
const listFood = async(req, res) => {
    try {
        const food = await foodModel.find()
        res.json({success: true, data: food})
    } catch (error) {
        console.log(error)
        res.json({success: false, message: "Error listing food"})
    }
}

// DEL api/food/remove
// id: _id
const removeFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body.id)

        if(!food) {
            return res.json({success: false, message: "Food not found"})
        }

        fs.unlink(`uploads/${food.image}`, (err) => {
            if(err) console.log(err)
        })

        await food.deleteOne()
        res.json({success: true, message: "Food removed successfully"})
    } catch (error) {
        console.log(error)
        res.json({success: false, message: "Error removing food"})
    }
};

export { addFood, listFood, removeFood }