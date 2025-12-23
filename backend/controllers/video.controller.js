import Video from '../models/Video.js'

export async function uploadVideo(req,res) {
    try {
        const newVideo = new Video({...req.body,userId:req.user.id});
        await newVideo.save();
        return res.status(201).json({success:true,video:{
            ...newVideo._doc
        }})
    } catch (error) {
        console.log("Error in uploadVideo controllers",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"});
    }
}

export async function getVideo(req,res) {
    try {
        const video = await Video.findById(req.params.id);
        if(!video){
            return res.status(404).json({success:false,message:"Video not found"})
        }
        return res.status(200).json({success:true,video:{
            ...video._doc
        }})
    } catch (error) {
        console.log("Error in getVideo controller",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }
}

export async function deleteVideo(req,res) {
    try {
        const video = await Video.findById(req.params.id);
        if(video.userId !== req.user.id){
            return res.status(403).json({success:false,message:"Unauthorized access"})
        }
        await video.deleteOne();
        return res.status(200).json({success:true,message:"Video Deleted"})
    } catch (error) {
        console.log("Error in deleteVideo Controller",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }
}

export async function likeVideo(req,res) {
    try {
        const video = await Video.findByIdAndUpdate(req.params.id,{$addToSet : {likes : req.user.id},$pull : {dislikes : req.user.id}});
        return res.status(200).json({success:true,video:{
            ...video._doc
        }});
    } catch (error) {
        console.log("Error in likeVideo Controller",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }
}

export async function dislikeVideo(req,res) {
    try {
        const video=await findByIdAndUpdate(req.parmas.id,{ $addToSet : {dislikes : req.user.id}, $pull : {likes:req.user.id}});
        return res.status(200).json({success:true,video:{
            ...video._doc
        }});
    } catch (error) {
        console.log("Error in dislikeVideo Controller",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }
}

export async function trending(req,res) {
    try {
        const videos = await Video.find().sort({views:-1});
        return res.status(200).json({success:true,videos:{
            ...videos._doc
        }})
    } catch (error) {
        console.log("Error in trending Controller",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }
}