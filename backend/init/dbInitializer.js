import foodModel from '../models/foodModel.js';
import { connectDB } from '../config/db.js';
import dotenv from "dotenv";
import {food_list} from './initData.js';
import mongoose from 'mongoose';

dotenv.config({ path: '../.env' });

import express from 'express';

const app = express();
const port = 3000;
app.listen(port, () => console.log('app is runnig.'));

connectDB();
//clearing existing data
await foodModel.deleteMany({});
// Insert all documents
const result = await foodModel.insertMany(food_list);

console.log(`${result.length} foods inserted successfully.`);

mongoose.connection.close();
// const foods = async () => {
//     const foodItems = await foodModel.find({});
//     return foodItems;
// };
// const foodList = await foods();
// console.log(foodList);
