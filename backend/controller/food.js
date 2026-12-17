import foodModel from "../models/food.js";
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
    isCloudinaryConfigured,
    uploadBufferToCloudinary,
    deleteFromCloudinaryByUrl
} from "../config/cloudinary.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.resolve(__dirname, '../uploads');

// POST api/food/add
const addFood = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "Food image is required" });
        }

        const { name, description, price, category } = req.body;
        const parsedPrice = Number(price);

        if (!name || !description || !category || !Number.isFinite(parsedPrice) || parsedPrice <= 0) {
            return res.status(400).json({ success: false, message: "Valid name, description, category, and price are required" });
        }

        let imageValue;
        if (isCloudinaryConfigured()) {
            const uploaded = await uploadBufferToCloudinary(req.file.buffer);
            imageValue = uploaded.url;
        } else {
            await fs.promises.mkdir(uploadsDir, { recursive: true });
            const safeOriginalName = path.basename(req.file.originalname).replace(/[^a-zA-Z0-9._-]/g, '_');
            const filename = `${Date.now()}_${safeOriginalName}`;
            await fs.promises.writeFile(path.join(uploadsDir, filename), req.file.buffer);
            imageValue = filename;
        }

        const food = new foodModel({
            name: String(name).trim(),
            description: String(description).trim(),
            price: parsedPrice,
            image: imageValue,
            category: String(category).trim(),
        });

        await food.save();
        res.status(201).json({ success: true, message: "Food added successfully", data: food });
    } catch (error) {
        console.error("Error adding food:", error);
        res.status(500).json({ success: false, message: "Error adding food" });
    }
}

// GET api/food/list
const listFood = async (req, res) => {
    try {
        const food = await foodModel.find();
        res.json({ success: true, data: food });
    } catch (error) {
        console.error("Error listing food:", error);
        res.status(500).json({ success: false, message: "Error listing food" });
    }
}

// POST/DELETE api/food/remove
// id: _id
const removeFood = async (req, res) => {
    try {
        const id = req.body?.id || req.query?.id;
        if (!id) {
            return res.status(400).json({ success: false, message: "Food ID is required" });
        }

        const food = await foodModel.findById(id);

        if (!food) {
            return res.status(404).json({ success: false, message: "Food not found" });
        }

        if (food.image && food.image.startsWith('http')) {
            try {
                await deleteFromCloudinaryByUrl(food.image);
            } catch (cloudErr) {
                console.error("Error deleting image from Cloudinary:", cloudErr);
            }
        } else if (food.image) {
            const localPath = path.join(uploadsDir, path.basename(food.image));
            fs.unlink(localPath, (err) => {
                if (err && err.code !== 'ENOENT') console.log(err);
            });
        }

        await food.deleteOne();
        res.json({ success: true, message: "Food removed successfully" });
    } catch (error) {
        console.error("Error removing food:", error);
        res.status(500).json({ success: false, message: "Error removing food" });
    }
};

export { addFood, listFood, removeFood }