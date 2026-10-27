import foodModel from "../models/food.js";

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


const listFood = async(req, res) => {
    try {
        const food = await foodModel.find()
        res.json({success: true, data: food})
    } catch (error) {
        console.log(error)
        res.json({success: false, message: "Error listing food"})
    }
}

export {addFood, listFood}