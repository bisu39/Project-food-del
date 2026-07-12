import { userModel } from "../../models/userModel.js";

// add items to user cart
const addToCart = async (req, res) => {
    try {
        let userData = await userModel.findOne({ _id: req.body.userId });
        let cartData = userData.cart || {};
        if (!cartData[req.body.itemId]) {
            cartData[req.body.itemId] = 1;
        } else {
            cartData[req.body.itemId] += 1;
        }
        await userModel.findByIdAndUpdate(req.body.userID, { cart: cartData });
        res.json({ success: true, message: "Item added to cart successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}

// remove items form user cart
const removeFormCart = async (req, res) => {
    try {
        const userData = await userModel.findOne({ _id: req.body.userID });
        if (!userData) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        const itemId = req.body.itemId;
        const cartData = userData.cart || {};

        if (!itemId || !cartData[itemId] || cartData[itemId] <= 0) {
            return res.status(400).json({ success: false, message: "Item not found in cart" });
        }

        cartData[itemId] -= 1;
        if (cartData[itemId] === 0) {
            delete cartData[itemId];
        }

        await userModel.findByIdAndUpdate(req.body.userID, { cart: cartData });
        res.json({ success: true, message: "Item removed successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }

}

// fetch user cart data
const getCart = async (req, res) => {
    try {
        let userData = await userModel.findOne({ _id: req.body.userID });
        res.json({ success: true, data: userData.cart || {} });
    } catch (error) {
        res.json({ success: false, data: "Error" });
    }
}
export { addToCart, removeFormCart, getCart };