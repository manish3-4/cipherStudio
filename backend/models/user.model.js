import mongoose from "mongoose";

const userSchema =  new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        unique:true,
        index:true,
        required:true,
    },
    password:{
        type:String,
        required:true,
        minlength:6
    },
    gender:{
        type:String,
        enum:["male", "female"],
        required:true,
    },
    mobile:{
        type:String,
        required:true,
    },
    profilePic:{
        type:String,
        required:true,
    },
    lastLoggedIn:{
        type:Date,
        default:Date.now,
    },
    settings:{
        theme:{
            type:String,
            enum:["light", "dark"],
            default:"light"
        }
    }
}, {timestamps: true});

const User = mongoose.model("User", userSchema);

export default  User;
