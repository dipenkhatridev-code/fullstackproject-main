import foodModel from "../models/food.model.js";
import uploadOnClondinary from "../utils/cloudinary.js";

export const addFood = async (req, res) => {
    try{
        const { name, description, price, category } = req.body;
        console.log(req.file);
        let url = null;

        if(req.file){
            const cloudinaryResponse = await uploadOnClondinary(req.file.path);
            url = cloudinaryResponse.secure_url;
        }
        const food = await foodModel.create({
            name,
            description,
            price,
            category,
            image: url
        });
        res.status(201).json({
            message: "Food added successfully",
            success: true,
            food,
        });
    } catch (error) {
        res.status(500).json({ 
            message: "internal server error",
            success: false,
            error,
        });
    }
}

export const getFoods = async (req, res) => {
    try {
        const foods = await foodModel.find();
        if(foods.length === 0){
            return res.status(404).json({
                message: "No foods found",
                success: false,
            });
        }
        res.status(200).json({
            message: "Foods fetched successfully",
            success: true,
            foods,
        });
    } catch (error) {
        res.status(500).json({
            message: "internal server error",   
            success: false,
            error,
        });
    }
}

export const getFoodById = async (req, res) => {
    try {
        const id = req.params.id;
        const food = await foodModel.findById(id);
        if(!food){
            return res.status(404).json({
                message: "Food not found",
                success: false,
            });
        }
        res.status(200).json({
            message: "Food fetched successfully",
            success: true,
            food,
        });
    } catch (error) {
        res.status(500).json({
            message: "internal server error",   
            success: false,
            error,
        });
    }
}

export const deleteFood = async (req, res) => {
    try{
        const id = req.params.id
        await foodModel.findByIdAndDelete(id)

        res.status(200).json({
            message: "food removed",
            success: true,
        })
    }catch(error){
        res.status(500).json({
            message: "internal server error",   
            success: false,
            error,
        });
    }
}

export const editFood = async (req, res) => {
    try{
        const id = req.params.id

        const food = await foodModel.findById(id)
        const { name, description, price, category } = req.body;

        let url = food.image;
        if(req.file){
            const cloudinaryResponse = await uploadOnClondinary(req.file.path)

            url = cloudinaryResponse.secure_url
        }
        
        const updatedFood = await foodModel.findByIdAndUpdate(id, {
            name,
            description,
            price,
            category,
            image: url,
        })

        res.status(200).json({
            message: "food edited",
            success: true,
            updatedFood,
        })
    }catch(error){
        res.status(500).json({
            message: "internal server error",   
            success: false,
            error,
        });
    }
}
