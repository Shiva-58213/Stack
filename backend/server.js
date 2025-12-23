import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors'
import { configDotenv } from "dotenv";
import { connectDB } from './lib/connectDB.js';
import authRoutes from './routes/auth.route.js';
import userRoutes from './routes/user.route.js';
import videoRoutes from './routes/video.route.js'
import commentRoutes from './routes/comment.route.js'
const app=express();

configDotenv();
const PORT = process.env.PORT;

connectDB();
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use('/api/auth',authRoutes);
app.use('/api',userRoutes)
app.use('/api/video',videoRoutes)
app.use('/api/comment',commentRoutes)
app.listen(PORT,()=>{
    console.log(`"Server is started in the port ${PORT}"`);
    
})