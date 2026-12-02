import { Router } from "express"
import { adminLogin, getCurrentUser, google, signin, signout, signup } from "../controllers/user.controller.js"
import { adminAuth } from "../middleware/adminAuth.js"
import { isAuth } from "../middleware/auth.js"

const userRoute = Router()

userRoute.post("/signup", signup)
userRoute.post("/signin", signin)
userRoute.post("/signout", signout)
userRoute.get("/me", isAuth, getCurrentUser)
userRoute.get("/admin/me", adminAuth, (req, res) => {
    return res.status(200).json({
        success: true,
        user: { name: "Administrator", email: process.env.ADMIN_EMAIL },
    })
})
userRoute.post("/adminlogin", adminLogin)
userRoute.get("/admin/verify", adminAuth, (req, res) => {
    return res.status(200).json({ success: true })
})
userRoute.post("/google", google)

export default userRoute