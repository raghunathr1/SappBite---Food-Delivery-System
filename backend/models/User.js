const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true, 'name is required'],
        trim:true

    },
    email:{
        type:String,
        required:[true,'Email is required'],
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minlength:6
    },
    role:{
        type:String,
        enum:['customer', 'admin'],
        default:'customer'
    },
    phone:{
        type:String,
        trim:true,
        default:''
    },
    address:{
        type:String,
        trim:true,
        default:''
    }
},
{
    timestamps:true
})

const User = mongoose.model("User", userSchema);
module.exports = User