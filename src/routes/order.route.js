import { Router } from "express"
import { adminAuth } from "../middleware/adminAuth.js"
import { isAuth } from "../middleware/auth.js"
import { allOrders, placeOrder, PlaceOrderRazorpay, PlaceOrderStripe, updateStatus, userOrders } from "../controllers/order.controller.js"

const orderRoute = Router()
// admin feature
orderRoute.post("/list", adminAuth, allOrders)
orderRoute.post("/status", adminAuth, updateStatus)

// payment
orderRoute.post("/place", isAuth, placeOrder)
orderRoute.post("/stripe", isAuth, PlaceOrderStripe)
orderRoute.post("/razorpay", isAuth, PlaceOrderRazorpay)
// user
orderRoute.post("/userorders", isAuth, userOrders)

export default orderRoute 