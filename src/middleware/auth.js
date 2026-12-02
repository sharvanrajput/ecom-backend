import jwt from "jsonwebtoken"
import { User } from "../models/User.js"

export const isAuth = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization
        const token = req.cookies.token || (
            authorization?.startsWith("Bearer ") ? authorization.slice(7) : null
        )

        if (!token) {
            return res.status(401).json({ success: false, message: "Unauthorizsed request" })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findById(decoded.id)

        if (!user) {
            return res.status(401).json({ success: false, message: "Invalid or expired token" })
        }

        req.user = user
        next()
    } catch (error) {
        return res.status(401).json({ success: false, message: "Invalid or expired token" })
    }
}