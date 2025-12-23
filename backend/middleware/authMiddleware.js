import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import {configDotenv} from "dotenv";
configDotenv();

export const protectRoute = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({ success: false, message: "Unauthorized or No Token provided" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded) {
            return res.status(401).json({ success: false, message: "Unauthorized or Invalid Token" });
        }

        const user = await User.findOne({ _id: decoded.userId });
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        req.user = user;
        next();
    } catch (error) {
        console.log("Error in authMiddleware", error.message);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};
