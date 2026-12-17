import orderModel from "../models/order.js";
import userModel from "../models/user.js";
import foodModel from "../models/food.js";
import Razorpay from "razorpay";
import crypto from "crypto";

const DELIVERY_FEE = 20;
const VALID_ORDER_STATUSES = ["Food Processing", "Out for delivery", "Delivered"];
const PROMO_CODES = {
    TOMATO20: { type: "percent", value: 20, maxDiscount: 100 },
    FREEDEL: { type: "free_delivery" },
};

function calculatePromoTotals(subtotal, promoCode) {
    const code = typeof promoCode === "string" ? promoCode.trim().toUpperCase() : "";
    const promo = PROMO_CODES[code];
    let discount = 0;
    let deliveryFee = DELIVERY_FEE;

    if (promo?.type === "percent") {
        discount = Math.min(Math.round((subtotal * promo.value) / 100), promo.maxDiscount);
    } else if (promo?.type === "free_delivery") {
        deliveryFee = 0;
    }

    return {
        amount: Math.max(0, subtotal - discount + deliveryFee),
        discount,
        deliveryFee,
    };
}

const getRazorpayInstance = () => {
    const key = process.env.RAZORPAY_TEST_API_KEY || process.env.RAZORPAY_KEY_ID;
    const secret = process.env.RAZORPAY_TEST_SECRET_KEY || process.env.RAZORPAY_KEY_SECRET;

    if (!key || !secret) {
        return null;
    }

    return new Razorpay({
        key_id: key.trim(),
        key_secret: secret.trim(),
    });
};

// Placing user order for frontend
const placeOrder = async (req, res) => {
    try {
        const userId = req.userId || req.body?.userId;
        const { items, address, promoCode } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({ success: false, message: "Cart is empty" });
        }

        if (!address || typeof address !== "object") {
            return res.status(400).json({ success: false, message: "Delivery address is required" });
        }

        // Recalculate order total from authoritative DB food prices
        const requestedIds = items.map((item) => item._id).filter(Boolean);
        const dbFoods = await foodModel.find({ _id: { $in: requestedIds } });
        const foodById = new Map(dbFoods.map((food) => [String(food._id), food]));

        const verifiedItems = [];
        let subtotal = 0;

        for (const item of items) {
            const dbFood = foodById.get(String(item._id));
            const quantity = Number(item.quantity);
            if (!dbFood || !Number.isInteger(quantity) || quantity <= 0) {
                return res.status(400).json({ success: false, message: "Invalid item or quantity in cart" });
            }
            subtotal += dbFood.price * quantity;
            verifiedItems.push({
                _id: dbFood._id,
                name: dbFood.name,
                price: dbFood.price,
                image: dbFood.image,
                category: dbFood.category,
                quantity,
            });
        }

        const { amount: verifiedAmount } = calculatePromoTotals(subtotal, promoCode);

        const newOrder = new orderModel({
            userId,
            items: verifiedItems,
            amount: verifiedAmount,
            address,
        });
        await newOrder.save();
        await userModel.findByIdAndUpdate(userId, { cartData: {} });

        const razorpayInstance = getRazorpayInstance();
        const activeKey = process.env.RAZORPAY_TEST_API_KEY || process.env.RAZORPAY_KEY_ID;

        if (razorpayInstance && activeKey) {
            const options = {
                amount: Math.round(verifiedAmount * 100), // amount in paise
                currency: "INR",
                receipt: newOrder._id.toString(),
            };

            const razorpayOrder = await razorpayInstance.orders.create(options);

            return res.json({
                success: true,
                order: razorpayOrder,
                orderId: newOrder._id,
                key_id: activeKey.trim(),
            });
        } else {
            // Fallback when Razorpay test keys are not configured in .env
            return res.json({
                success: true,
                message: "Order placed successfully (Cash on Delivery / Direct)",
                orderId: newOrder._id,
            });
        }
    } catch (error) {
        console.error("Error in placeOrder:", error);
        res.status(500).json({ success: false, message: error.message || "Error placing order" });
    }
};

// Verify Razorpay order payment signature or cancel unpaid order
const verifyOrder = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId, success } = req.body;
        const secret = process.env.RAZORPAY_TEST_SECRET_KEY || process.env.RAZORPAY_KEY_SECRET;

        if (!orderId) {
            return res.status(400).json({ success: false, message: "Order ID is required" });
        }

        // 1. Razorpay signature verification
        if (razorpay_order_id && razorpay_payment_id && razorpay_signature) {
            if (!secret) {
                return res.status(500).json({ success: false, message: "Razorpay secret key not configured" });
            }

            const sign = razorpay_order_id + "|" + razorpay_payment_id;
            const expectedSign = crypto
                .createHmac("sha256", secret.trim())
                .update(sign.toString())
                .digest("hex");

            if (razorpay_signature === expectedSign) {
                await orderModel.findByIdAndUpdate(orderId, { payment: true });
                return res.json({ success: true, message: "Payment verified successfully" });
            } else {
                await orderModel.findOneAndDelete({ _id: orderId, payment: false });
                return res.status(400).json({ success: false, message: "Payment verification failed" });
            }
        }

        // 2. Allow cancelling only unpaid orders when payment explicitly failed/cancelled
        if (success === "false" || success === false) {
            await orderModel.findOneAndDelete({ _id: orderId, payment: false });
            return res.json({ success: false, message: "Payment cancelled / failed" });
        }

        return res.status(400).json({ success: false, message: "Missing Razorpay verification parameters" });
    } catch (error) {
        console.error("Error verifying order:", error);
        res.status(500).json({ success: false, message: "Error verifying order" });
    }
};

// Fetch orders of a specific user
const userOrders = async (req, res) => {
    try {
        const userId = req.userId || req.body?.userId;
        const orders = await orderModel.find({ userId }).sort({ date: -1 });
        res.json({ success: true, data: orders });
    } catch (error) {
        console.error("Error fetching user orders:", error);
        res.status(500).json({ success: false, message: "Error fetching user orders" });
    }
};

// List all orders for admin panel
const listOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({}).sort({ date: -1 });
        res.json({ success: true, data: orders });
    } catch (error) {
        console.error("Error listing orders:", error);
        res.status(500).json({ success: false, message: "Error listing orders" });
    }
};

// Update order status (Admin)
const updateStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;
        if (!orderId || !VALID_ORDER_STATUSES.includes(status)) {
            return res.status(400).json({ success: false, message: "Valid orderId and status are required" });
        }

        const updated = await orderModel.findByIdAndUpdate(orderId, { status }, { new: true });
        if (!updated) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        res.json({ success: true, message: "Status updated successfully" });
    } catch (error) {
        console.error("Error updating order status:", error);
        res.status(500).json({ success: false, message: "Error updating order status" });
    }
};

export { placeOrder, verifyOrder, userOrders, listOrders, updateStatus };
