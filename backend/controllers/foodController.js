const mongoose = require('mongoose')
const Food = require('../models/Food');
const { findById } = require('../models/User');

// add food 
const addFood = async (req, res)=>{
    try{
        const {name, description, price, category, img} = req.body;
        const food = await Food.create({
            name,description,price,category,img
        })
        res.status(201).json({
            success:true,
            message:'Food Added',
            food
        })
    }catch(error){
        res.status(400).json({
            success:false,
            message:error.message
        })
    }
}


// Get all Foood

const getFood = async (req, res)=>{
    try{
        const foods = await Food.find().sort({createdAt:-1})
        res.status(200).json({
            success:true,
            message:'All Food Fetched',
            count:foods.length,
            foods
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message,
        })
    }
}

const getSingleFood = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Food ID'
            });
        }

        const food = await Food.findById(id);

        if (!food) {
            return res.status(404).json({
                success: false,
                message: 'Food Not Found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Food Fetched Successfully',
            food
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Update Food
const updateFood = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Food ID'
            });
        }

        const { name, description, price, category, img, isAvailable } = req.body;

        const updates = {};

        if (name !== undefined) updates.name = name;
        if (description !== undefined) updates.description = description;
        if (price !== undefined) updates.price = price;
        if (category !== undefined) updates.category = category;
        if (img !== undefined) updates.img = img;
        if (isAvailable !== undefined) updates.isAvailable = isAvailable;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide details to update'
            });
        }

        const food = await Food.findByIdAndUpdate(
            id,
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!food) {
            return res.status(404).json({
                success: false,
                message: 'Food Not Found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Food Updated Successfully',
            food
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Food
const deleteFood = async (req, res)=>{
    try{
        const {id} = req.params;
        if(!mongoose.Types.ObjectId.isValid(id)){
            res.status(400).json({
                success:false,
                message:'Invalid id'
            })
        }
        const food = await Food.findByIdAndDelete(id)
        if(!food){
            res.status(404).json({
                success:false,
                message:'Food is Not Available',

            })
        }

        res.status(200).json({
            success:true,
            message:'Food Deleted',
            food
        })

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
module.exports = {addFood, getFood, getSingleFood, updateFood, deleteFood}