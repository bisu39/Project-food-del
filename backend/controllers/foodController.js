import foodModel from "../models/foodModel.js";
import fs from 'fs';

// add food item
async function addFood(req, res) {
    let image_filename = `${req.file.filename}`;
    const food = new foodModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: image_filename
    });
    try {
        await food.save();
        res.json({ success: true, message: "Food added" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })

    }

}

// all listed food items
const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({});
        res.json({ success: true, data: foods });
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" });
    }
}

//remove item
const removrFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body.id);
        fs.unlink(`uploads/${food.image}`, (err) => { console.log(err)});
        await foodModel.findByIdAndDelete(food._id);
        res.json({success:true,message:"Item deleted"})
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" });
    }

}
export { addFood, listFood, removrFood };