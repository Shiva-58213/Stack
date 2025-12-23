import User from "../models/User.js";

export async function getUser(req,res) {
    try {
        if(req.user.id !== req.params.id){
            return res.status(403).json({success:false,message:"Unauthorized access"})
        }
        const user = await User.findById(req.params.id);
        return res.status(200).json({success:true,user:{
            ...user._doc,
            password:""
        }})
    } catch (error) {
        console.log("Error in getUser Controller",error.message);
        return res.status(500).json({success:false,message:"Tnternal Server Error"});
    }
}

export async function updateUser(req,res) {
    try {
        if(req.user.id !== req.params.id){
            return res.status(403).json({success:false,message:"Unauthorized access"})
        }
        const updatedUser= await User.findByIdAndUpdate(req.params.id,{$set:req.body},{new:true});
        return res.status(200).json({success:true,user:{
            ...updatedUser._doc,
            password:""
        }})
    } catch (error) {
        console.log("Error in updateUser Controller ",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"});
        
    }
}

export async function subscribeUser(req,res) {
    try {
        if(req.params.id===req.user.id){
            return res.status(400).json({success:false,message:"You cannot subscribe your Channel"});
        }
        const updatedUser = await User.findById(req.user.id);
        const targetUser = await User.findById(req.params.id);
        if(!targetUser || !updatedUser){
            return res.status(400).json({success:false,message:"User not found"});
        }
        if(updatedUser.subscribedUsers.includes(req.params.id)){
            return res.status(400).json({success:false,message:"Already Subscribed to this User"});
        }
        updatedUser.subscribedUsers.push(req.params.id);
        targetUser.subscribers +=1;
        await updatedUser.save();
        await targetUser.save();
        return res.status(200).json({success:true,user:{
            ...updatedUser._doc,
            password:""
        }})
    } catch (error) {
        console.log("Error in subscribeUser controller",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }
}

export async function unsubscribeUser(req,res) {
    try {
        if(req.params.id === req.user.id){
            return res.status(400).json({success:false,message:"You cannot unsubscribe your Channel"});
        }
        const updatedUser = await User.findById(req.user.id);
        const targetUser = await User.findById(req.params.id);
        if(!updatedUser || !targetUser){
            return res.status(400).json({success:false,message:"User Not found"});
        }
        if(!updatedUser.subscribedUsers.includes(req.params.id)){
            return res.status(400).json({success:false,message:"You are not subscribe to this channel"});
        }
        updatedUser.subscribedUsers = updatedUser.subscribedUsers.filter(id=> id.toString() !== targetUser._id.toString());
        targetUser.subscribers = Math.max(0,(targetUser.subscribers-1));
        await updatedUser.save();
        await targetUser.save();
        return res.status(200).json({success:true,user:{
            ...updatedUser._doc,
            password:""
        }});
    } catch (error) {
        console.log("Error in unSubscribe User controller",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"})
    }
}