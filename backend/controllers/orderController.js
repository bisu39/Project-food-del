import orderModel from "../models/orderModel.js";
import { userModel } from "../models/userModel.js";
import Stripe from "stripe";
import dotenv from "dotenv";
dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
// placing user order for frontend
const placeOrder = async (req, res) => {
    const frontend_url = process.env.FRONTEND_URL || "http://localhost:5174";
    try {
        const newOrder = new orderModel({
            userId: req.body.userId,
            items: req.body.items,
            amount: req.body.amount,
            address: req.body.address
        });
        await newOrder.save();
        await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });
        const line_items = req.body.items.map((item) => {
            return {
                price_data: {
                    currency: "inr",
                    product_data: {
                        name: item.name
                    },
                    unit_amount: item.price * 100*98
                },
                quantity: item.quantity
            }
        })
        line_items.push({
            price_data: {
                currency: "inr",
                product_data: {
                    name: "Delivery Charges"
                },
                unit_amount: 2 * 100*98
            },
            quantity: 1
        })
        const successUrl = new URL(`${frontend_url}/verify`);
        successUrl.searchParams.set('success', 'true');
        successUrl.searchParams.set('orderId', newOrder.id);

        const cancelUrl = new URL(`${frontend_url}/verify`);
        cancelUrl.searchParams.set('success', 'false');
        cancelUrl.searchParams.set('orderId', newOrder.id);

        console.log('Stripe redirect URLs:', {
            successUrl: successUrl.toString(),
            cancelUrl: cancelUrl.toString()
        });

        const session = await stripe.checkout.sessions.create({
            line_items: line_items,
            mode: 'payment',
            success_url: successUrl.toString(),
            cancel_url: cancelUrl.toString()
        });
        res.json({ success: true, session_url: session.url });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}
const verifyOrder = async (req, res) => {
    const { orderId, success } = req.body;
    try {
        if (success === "true") {
            await orderModel.findByIdAndUpdate(orderId, { payment: true })
            res.json({ success: true, message: "Paid" })
        } else {
            await orderModel.findByIdAndDelete(orderId)
            res.json({ success: true, message: " Not Paid" })
        }
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"});
    }
}
// Users orders for frontend
const getUserOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({ userId: req.body.userId }).sort({ date: -1 });
        res.json({ success: true, data: orders });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

const getOrderById = async (req, res) => {
    try {
        const order = await orderModel.findOne({ _id: req.params.orderId, userId: req.body.userId });
        if (!order) {
            return res.json({ success: false, message: "Order not found" });
        }
        res.json({ success: true, data: order });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}
// finding all the orders

const listOrders = async (req, res) => {
    try {
        const orders = await orderModel.find().sort({ date: -1 });
        res.json({ success: true, data: orders });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}
// handler function for order status
const updateStatus = async(req,res)=>{
    try {
        await orderModel.findByIdAndUpdate(req.body.orderId,{status:req.body.status});
        res.json({success:true,message:"Status Updated"});
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"});
    }
}
export { placeOrder, verifyOrder, getUserOrders, getOrderById, listOrders,updateStatus };