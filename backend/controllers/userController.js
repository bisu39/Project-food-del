import { userModel } from "../models/userModel.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import validator from 'validator';

// login user
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "User does not exist" });
        }
        const isMatched = await bcrypt.compare(password, user.password);
         if (!isMatched) {
            return res.json({ success: false, message: "Invalid credentials" });
        }
          if (isMatched) {
            const token = createToken(user._id,user.email);
            return res.json({ success: true, token });
        }
    } catch (error) {
        console.log(error);
        return res.json({ success: false, message: "error" });
    }

}

const createToken = (id, email) => {
    return jwt.sign({ id, email }, process.env.JWT_SECRET)
}
// register user
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        // checking user existence
        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "Email is already registered" });
        }
        // validating email format and strong password
        if (!validator.isEmail(email)) { // checks valid email syntax
            return res.json({ success: false, message: "Enter a valid email" });
        }
        if (password.length < 8) {
            return res.json({ success: false, message: " Password must be greater than 7 characters" });
        }
        //hashing user password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt)
        const newUser = new userModel({
            name,
            email,
            password: hashedPassword
        });

        const user = await newUser.save();
        const token = createToken(user._id, email);
        res.json({ success: true, token })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }

}

export { loginUser, registerUser }