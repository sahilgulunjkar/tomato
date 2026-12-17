import userModel from '../models/user.js';

// Add item to user cart
const addToCart = async (req, res) => {
    try {
        const userId = req.userId || req.body?.userId
        const itemId = req.body?.itemId

        if (!itemId) {
            return res.status(400).json({ success: false, message: "Item ID is required" })
        }

        const userData = await userModel.findById(userId)
        if (!userData) {
            return res.status(404).json({ success: false, message: "User not found" })
        }

        const cartData = userData.cartData || {}
        if (!cartData[itemId]) {
            cartData[itemId] = 1
        } else {
            cartData[itemId] += 1
        }

        await userModel.findByIdAndUpdate(userId, { cartData })
        res.json({ success: true, message: "Added to cart" })
    } catch (error) {
        console.log(error)
        res.status(500).json({ success: false, message: "Error adding to cart" })
    }
}

// Remove item from user cart
const removeFromCart = async (req, res) => {
    try {
        const userId = req.userId || req.body?.userId
        const itemId = req.body?.itemId

        if (!itemId) {
            return res.status(400).json({ success: false, message: "Item ID is required" })
        }

        const userData = await userModel.findById(userId)
        if (!userData) {
            return res.status(404).json({ success: false, message: "User not found" })
        }

        const cartData = userData.cartData || {}
        if (cartData[itemId] > 1) {
            cartData[itemId] -= 1
        } else {
            delete cartData[itemId]
        }

        await userModel.findByIdAndUpdate(userId, { cartData })
        res.json({ success: true, message: "Removed from cart" })
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error removing from cart" })
    }
}

// Fetch user cart data
const getCart = async (req, res) => {
    try {
        const userId = req.userId || req.body?.userId

        const userData = await userModel.findById(userId);
        if (!userData) {
            return res.status(404).json({ success: false, message: "User not found" })
        }

        const cartData = userData.cartData || {};
        res.json({ success: true, cartData });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error fetching cart data" })
    }
}

export { addToCart, removeFromCart, getCart }