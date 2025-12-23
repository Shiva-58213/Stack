import mongoose from "mongoose";
import { configDotenv } from "dotenv";

configDotenv();

export const connectDB = async () => {
    try {
        const conn= await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB is Connected Successfully ${conn.connection.host}`);
    } catch (error) {
        console.log("Error in connectDB",error.message);
        
    }
}