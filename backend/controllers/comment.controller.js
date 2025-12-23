import Comment from '../models/Comment.js'

export async function addComment(req,res) {
    try {
        const newComment = new Comment({...req.body,userId : req.user.id});
        await newComment.save();
        return res.status(201).json({success:true,comment:{
            ...newComment._doc
        }});
    } catch (error) {
        console.log("Error in addComment Controller",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }
}

export async function deleteComment(req,res) {
    try {
        const comment = await Comment.findById(req.params.id);
        if(comment.userId !== req.user.id){
            return res.status(403).json({success:false,message:"Unauthorized access"});
        }
        await comment.deleteOne();
        return res.status(200).json({success:true,comment:{
            ...comment._doc
        }})
    } catch (error) {
        console.log("Error in deleteComment Controller",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }
}

export async function getComments(req,res) {
    try {
        const comment = await Comment.find({videoId:req.params.id}).sort({createdAt : -1});
        return res.status(200).json({success:true,comment:{
            ...comment._doc
        }})
    } catch (error) {
        console.log("Error in getComments Controller",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }
}