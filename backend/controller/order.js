import orderModel from "../models/order.js";
import userModel from "../models/user.js";
import Razorpay from "razorpay";
import crypto from "crypto";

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
        const userId = req.body.userId || req.userId;
        const { items, amount, address } = req.body;

        if (!items || items.length === 0) {
            return res.json({ success: false, message: "Cart is empty" });
        }

        const newOrder = new orderModel({
            userId,
            items,
            amount,
            address,
        });
        await newOrder.save();
        await userModel.findByIdAndUpdate(userId, { cartData: {} });

        const razorpayInstance = getRazorpayInstance();
        const activeKey = process.env.RAZORPAY_TEST_API_KEY || process.env.RAZORPAY_KEY_ID;

        if (razorpayInstance && activeKey) {
            const options = {
                amount: Math.round(amount * 100), // amount in paise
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
        res.json({ success: false, message: error.message || "Error placing order" });
    }
};

// Verify Razorpay order payment signature or redirect status
const verifyOrder = async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId, success } = req.body;
        const secret = process.env.RAZORPAY_TEST_SECRET_KEY || process.env.RAZORPAY_KEY_SECRET;

        // 1. Razorpay signature verification
        if (razorpay_order_id && razorpay_payment_id && razorpay_signature) {
            if (!secret) {
                return res.json({ success: false, message: "Razorpay secret key not configured" });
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
                await orderModel.findByIdAndDelete(orderId);
                return res.json({ success: false, message: "Payment verification failed" });
            }
        }

        // 2. Direct or redirect verification fallback
        if (success === "true" || success === true) {
            await orderModel.findByIdAndUpdate(orderId, { payment: true });
            return res.json({ success: true, message: "Payment verified successfully" });
        } else if (success === "false" || success === false) {
            await orderModel.findByIdAndDelete(orderId);
            return res.json({ success: false, message: "Payment cancelled / failed" });
        }

        return res.json({ success: false, message: "Missing verification parameters" });
    } catch (error) {
        console.error("Error verifying order:", error);
        res.json({ success: false, message: "Error verifying order" });
    }
};

// Fetch orders of a specific user
const userOrders = async (req, res) => {
    try {
        const userId = req.body.userId || req.userId;
        const orders = await orderModel.find({ userId });
        res.json({ success: true, data: orders });
    } catch (error) {
        console.error("Error fetching user orders:", error);
        res.json({ success: false, message: "Error fetching user orders" });
    }
};

// List all orders for admin panel
const listOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({});
        res.json({ success: true, data: orders });
    } catch (error) {
        console.error("Error listing orders:", error);
        res.json({ success: false, message: "Error listing orders" });
    }
};

// Update order status (Admin)
const updateStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;
        await orderModel.findByIdAndUpdate(orderId, { status });
        res.json({ success: true, message: "Status updated successfully" });
    } catch (error) {
        console.error("Error updating order status:", error);
        res.json({ success: false, message: "Error updating order status" });
    }
};

export { placeOrder, verifyOrder, userOrders, listOrders, updateStatus };
