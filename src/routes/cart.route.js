import { Router } from "express"
import { addToCart, getUserCart, updateCart } from "../controllers/cart.controller.js"
import { isAuth } from "../middleware/auth.js"

const cartRoute = Router()

cartRoute.get("/get", isAuth, getUserCart)
cartRoute.post("/get", isAuth, getUserCart)
cartRoute.post("/add", isAuth, addToCart)
cartRoute.post("/update", isAuth, updateCart)

export default cartRoute