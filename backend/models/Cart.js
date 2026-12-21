const mongoose = require('mongoose')

const cartSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
        required:true,
        unique:true
    },
    items:[
        {
            food:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'food',
                required:true
            },
            quantity:{
                type:Number,
                requuired:true,
                defalut:1,
                min:1
            }
        }
    ]
},
{
    timestamps:true
})

const Cart = new mongoose.model('Cart', cartSchema);
module.exports = Cart