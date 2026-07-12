import mongoose from "mongoose";
const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    }
});
const foodModel = mongoose.model("food", foodSchema); //food is the model name. Using this an collection with it's plural form in lowercase is will be created in database by mongoose 

export default foodModel;