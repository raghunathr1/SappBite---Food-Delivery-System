const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true, 'Food is Required'],
        trim:true
    },
    description:{
        type:String,
        required:[true,'Description is required'],
        trim:true
    },
    price:{
        type:Number,
        required:[true, 'Price is required'],
        min:[0,'Price cannot be Negative']
    },
    category:{
        type:String,
        required:[true, 'Category Required'],
        trim:true
    },
    img:{
        type:String,
        default:''
    },
    isAvailable:{
        type:Boolean,
        default:true
    }
},{
    timestamps:true
}
)

const Food = mongoose.model('Food',foodSchema)
module.exports = Food;