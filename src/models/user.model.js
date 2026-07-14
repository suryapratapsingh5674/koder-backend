import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    userName:{
        type:String,
        required:[true, "userName is required"]
    },
    email:{
        type:String,
        required:[true, "email is required"],
        unique:true,
    },
    password:{
        type:String,
        required:[true, "password is required"],
    },
    gender:{
        type:String,
        enum:["male", "female", "others"],
        default: "male"
    }
})

const userModel = mongoose.model('user', userSchema);

export default userModel;