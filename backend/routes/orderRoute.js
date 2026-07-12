import express from 'express';
import authMiddleware from "../middleware/auth.js";
import { placeOrder, verifyOrder, getUserOrders, getOrderById, listOrders, updateStatus } from '../controllers/orderController.js';
const orderRouter = express.Router();

orderRouter.post("/place", authMiddleware, placeOrder);
orderRouter.post("/verify", verifyOrder);
orderRouter.post("/userorders",authMiddleware,getUserOrders);
orderRouter.get("/user-orders", authMiddleware, getUserOrders);
orderRouter.get("/order/:orderId", authMiddleware, getOrderById);
orderRouter.get("/list",listOrders);
orderRouter.post("/status",updateStatus)

export { orderRouter };