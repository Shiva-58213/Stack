import mongoose from "mongoose";
import bcrypt from 'bcryptjs'
import User from "../models/User.js"
import {generateToken} from '../utils/generateToken.js'
import {sendOtpService} from '../utils/sendOtp.js'

export async function register(req,res) {
    try {
        const {username,email,password}= req.body;
        if(!username || !email || !password){
            return res.status(400).json({success:false,message:"All Fields are required"});
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValidEmail = emailRegex.test(email);
        if(!isValidEmail){
            return res.status(400).json({success:false,message:"Invalid Email"});
        }

        if(password.length<6){
            return res.status(400).json({success:false,message:"Password is too short"});
        }

        const isExistingUsername = await User.findOne({username});
        if(isExistingUsername){
            return res.status(400).json({success:false,message:"User with same username exists"});
        }

        const isExistingEmail = await User.findOne({email});
        if(isExistingEmail){
            return res.status(400).json({success:false,message:"User with same email exists"});
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);
        const newUser = new User({
            username,
            email,
            password:hashedPassword
        })
        await newUser.save();

        generateToken(newUser._id,res);
        return res.status(201).json({success:true,user:{
            ...newUser._doc,
            password:""
        }});

    } catch (error) {
        console.log("Error in register controller",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"});
    }
}

export async function login(req,res) {
    try {
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({success:false,message:"Please fill all the fileds"});
        }

        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({success:false,message:"Invalid Crendentials"});
        }

        const isPasswordValid=await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            return res.status(400).json({success:false,message:"Invalid Crendentials"});
        }

        generateToken(user._id,res);
        return res.status(200).json({success:true,user:{
            ...user._doc,
            password:""
        }});

    } catch (error) {
        console.log("Error in login controller",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"});
        
    }
}

export async function logout(req,res) {
    try {
        res.clearCookie('token',{
            maxAge: 7*24*60*60*1000,
            httpOnly:true,
            secure:false,
            sameSite:"strict"
        });
        return res.status(200).json({success:true,message:"Logged Out Successfully"});
    } catch (error) {
        console.log("Error in logout controller",error.message);
        return res.status(500).json({success:false,message:"Internal Server Error"});
        
    }
}

export async function sendOtp(req,res) {
    try {
        const {email} =req.body;
         if(!email){
            return res.status(400).json({success:false,message:"Please fill all the fileds"});
        }

        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({success:false,message:"Invalid Email"});
        }
        
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiry = Date.now() + 10 * 60 * 1000;
        user.otp=otp;
        user.otpExpiry=otpExpiry;
        await user.save();

        sendOtpService(email,"Your Otp Code",`"Your Otp Code is ${otp}"`);
        return res.status(200).json({success:true,message:"Otp sent successfully"})

    } catch (error) {
        console.log("Error in sendOtp controller",error.message);
        return res.status(500).json({success:false,message:"Internal server Error"})
        
    }
}

export async function resetPassword(req,res) {
    try {
        const {email,otp,newPassword} = req.body;
        const user= await User.findOne({email}).select('+otp');
        if(!user || otp!==user.otp || user.otpExpiry < Date.now()){
            return res.status(400).json({success:false,message:"Invalid or expired otp"});
        }

        if(newPassword.length<6){
            return res.status(400).json({success:false,message:"Please fill the fields"});
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword,salt);
        const isSamePassword = await bcrypt.compare(newPassword, user.password);
        if (isSamePassword) {
            return res.status(400).json({ success: false, message: "Please enter a password that hasn't been used before" });
        }
        user.password = hashedPassword;
        user.otp=undefined;
        user.otpExpiry=undefined;
        await user.save();

        return res.status(200).json({success:true,message:"Password changed successfully"})

    } catch (error) {
        console.log("Error in resetPassword controller",error.message);
        return res.status(500).json({success:false,message:"Internal server Error"})
    }
}