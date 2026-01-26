import mongoose from "mongoose";
import User from './User.js'

const videoSchema = mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    title:{
        type:String,
        required:true,
        trim:true,
        maxlength:100
    },
    description:{
        type:String,
        maxlength:500
    },
    videoUrl:{
        type:String,
        required:true
    },
    videoPublicId: {
        type: String,
        required: true
    },
    thumbnailUrl:{
        type:String,
        required:true
    },
    thumbnailPublicId: {
        type: String,
        required: true
    },
    tags:{
        type:[String],
        default:[]
    },
    category:{
        type:String,
        default:"General"
    },
    views:{
        type:Number,
        default:0
    },
    likes:{
        type:[mongoose.Schema.Types.ObjectId],
        ref:"User",
        default:[]
    },
    dislikes:{
        type:[mongoose.Schema.Types.ObjectId],
        ref:"User",
        default:[]
    },
    isPrivate:{
        type:Boolean,
        default:false
    }
},{timestamps:true});

const Video = mongoose.model("Video",videoSchema);
export default Video