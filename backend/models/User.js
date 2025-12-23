import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
        trim: true,
        minlength:3
    },
    email:{
        type: String,
        unique:true,
        required:true,
        trim: true,
        lowercase:true
    },
    password:{
        type:String,
        required:true,
        minlength:6,
    },
    profilePic:{
        type:String,
        default:""
    },
    coverImage:{
        type:String,
        default:""
    },
    subscribers:{
        type:Number,
        default:0
    },
    subscribedUsers:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ],
    isVerified:{
        type:Boolean,
        default:false
    },
    bio:{
        type:String,
        default:"",
        maxlength:160
    },
    otp: {
        type: String,
        default: "",
        select: false 
    },
    otpExpiry: {
        type: Date,
        default: Date.now
    },
    
},
{timestamps:true});

const User = mongoose.model("User",userSchema);
export default User;