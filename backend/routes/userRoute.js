import express from 'express';
import { loginUser, registerUser } from '../controllers/userController.js';
import { userModel } from '../models/userModel.js';


// user route
const userRouter = express.Router();

// api/user/register
userRouter.post("/register",registerUser)

// api/user/login
userRouter.post("/login", loginUser);

export { userRouter };