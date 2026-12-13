import mongoose from "mongoose"
import { Order } from "../models/order.js"
import { User } from "../models/User.js"

export const allOrders = async (req, res) => {
    try {
        const allorder = await Order.find()
        res.json({ success: true, allorder })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Unable to update cart." })
    }
}
export const updateStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body ?? {}
        if (typeof orderId !== "string" || !mongoose.isValidObjectId(orderId)) {
            return res.status(400).json({ success: false, message: "A valid order ID is required." })
        }
        if (typeof status !== "string" || !status.trim()) {
            return res.status(400).json({ success: false, message: "A valid status is required." })
        }

        const order = await Order.findByIdAndUpdate(
            orderId,
            { status: status.trim() },
            { new: true }
        )
        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found." })
        }

        return res.status(200).json({ success: true, message: "Status Updated", order })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Unable to update order status." })
    }
}
export const placeOrder = async (req, res) => {
    try {
        const { items, amount, address } = req.body
        const user = req.user

        const orderData = {
            user: user._id,
            items,
            amount,
            address,
            paymentMethod: "COD",
            payment: false,
        }

        const newOrder = await Order.create(orderData)
        user.userCart = {}
        user.save()
        return res.status(201).json({ success: true, message: "Order Placed", newOrder })

    } catch (error) {
        return res.status(500).json({ success: false, message: "cod error ." + error })
    }
}
export const PlaceOrderStripe = async (req, res) => {
    try {

    } catch (error) {
        return res.status(500).json({ success: false, message: "Unable to update cart." })
    }
}
export const PlaceOrderRazorpay = async (req, res) => {
    try {

    } catch (error) {
        return res.status(500).json({ success: false, message: "Unable to update cart." })
    }
}
export const userOrders = async (req, res) => {
    try {
        const { _id } = req.user
        const orders = await Order.find({ user: _id })
        res.json({ "Orders": orders })
    } catch (error) {
        return res.status(500).json({ success: false, message: "Unable to update cart." })
    }
}
