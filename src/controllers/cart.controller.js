import mongoose from "mongoose"
import { Product } from "../models/Product.js"

const getCartSize = (product, requestedSize) => {
    if (!Array.isArray(product.sizes) || product.sizes.length === 0) {
        return "one-size"
    }

    if (typeof requestedSize !== "string") return null

    const size = product.sizes.find(
        (availableSize) => availableSize.toLowerCase() === requestedSize.toLowerCase()
    )
    return size?.toLowerCase() ?? null
}

export const getUserCart = async (req, res) => {
    return res.status(200).json({ success: true, cart: req.user.userCart ?? {} })
}

export const addToCart = async (req, res) => {
    try {
        const { itemId, size } = req.body ?? {}
        if (typeof itemId !== "string" || !mongoose.isValidObjectId(itemId)) {
            return res.status(400).json({ success: false, message: "A valid product is required." })
        }

        const product = await Product.findById(itemId)
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found." })
        }

        const sizeKey = getCartSize(product, size)
        if (!sizeKey) {
            return res.status(400).json({ success: false, message: "Choose a valid size." })
        }

        const cart = req.user.userCart ?? {}
        const productItems = cart[itemId] ?? {}

        req.user.userCart = {
            ...cart,
            [itemId]: {
                ...productItems,
                [sizeKey]: (Number(productItems[sizeKey]) || 0) + 1,
            },
        }
        await req.user.save()

        return res.status(200).json({ success: true, cart: req.user.userCart })
    } catch (error) {
        console.error("Adding item to cart failed:", error)
        return res.status(500).json({ success: false, message: "Unable to add item to cart." })
    }
}

export const updateCart = async (req, res) => {
    try {
        const { itemId, size, quantity } = req.body ?? {}
        if (typeof itemId !== "string" || !mongoose.isValidObjectId(itemId)) {
            return res.status(400).json({ success: false, message: "A valid product is required." })
        }
        if (!Number.isInteger(quantity) || quantity < 0) {
            return res.status(400).json({ success: false, message: "Quantity must be a non-negative whole number." })
        }

        const product = await Product.findById(itemId)
        const sizeKey = product
            ? getCartSize(product, size)
            : typeof size === "string" && size.length > 0
                ? size.toLowerCase()
                : null
        if (!sizeKey) {
            return res.status(400).json({ success: false, message: "Choose a valid size." })
        }

        const cart = req.user.userCart ?? {}
        const productItems = cart[itemId]
        if (!productItems || productItems[sizeKey] === undefined) {
            return res.status(404).json({ success: false, message: "Cart item not found." })
        }

        const updatedProductItems = { ...productItems }
        if (quantity === 0) {
            delete updatedProductItems[sizeKey]
        } else {
            updatedProductItems[sizeKey] = quantity
        }

        const updatedCart = { ...cart }
        if (Object.keys(updatedProductItems).length === 0) {
            delete updatedCart[itemId]
        } else {
            updatedCart[itemId] = updatedProductItems
        }

        req.user.userCart = updatedCart
        await req.user.save()

        return res.status(200).json({ success: true, cart: req.user.userCart })
    } catch (error) {
        console.error("Updating cart failed:", error)
        return res.status(500).json({ success: false, message: "Unable to update cart." })
    }
}
