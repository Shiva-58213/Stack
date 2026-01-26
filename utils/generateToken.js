import jwt from 'jsonwebtoken';
import { configDotenv } from 'dotenv';
configDotenv();

export async function generateToken(userId,res) {
    const token = jwt.sign({userId},process.env.JWT_SECRET,{
        expiresIn:"7d"
    })
    res.cookie('token',token,{
        maxAge: 7*24*60*60*1000,
        httpOnly:true,
        secure:false,
        sameSite:"strict"
    });
    return token;
}