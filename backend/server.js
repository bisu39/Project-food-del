import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { foodRouter } from "./routes/foodRoute.js";
import { userRouter } from "./routes/userRoute.js";
import { cartRouter } from "./routes/cartRoute.js";
import { orderRouter } from "./routes/orderRoute.js";

// App config
const app = express();
const port = 4000;
dotenv.config();

// middleware
app.use(express.json());// json parser to req body
app.use(cors()); //Cross-Origin Resource Sharing

// DB connection
connectDB();

app.listen(port, () => {
    console.log(`App is running with ${port} port`);
});

// api endpoints
app.use("/api/food", foodRouter);
app.use("/image", express.static("uploads"));
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);