import mongoose from "mongoose";
import User from '../models/User.js'
import Video from '../models/Video.js'
const commentSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    videoId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Video",
        required:true
    },
    content:{
        type:String,
        maxlength:1000,
        required:true
    },
    likes:{
        type:[mongoose.Schema.Types.ObjectId],
        ref:"User",
        default:[]
    },
    replies:[
        {
            userId:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"User"
            },
            content:{
                type:String,
                maxlength:1000,
                required:true
            },
            createdAt:{
                type:Date,
                default:Date.now()
            }
        }
    ]
},{timestamps:true});

const Comment = mongoose.model("Comment",commentSchema)
export default Comment