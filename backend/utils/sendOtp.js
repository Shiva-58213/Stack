import nodemailer from "nodemailer"
import { configDotenv } from "dotenv";
configDotenv();
export function sendOtpService(to,subject,text) {
    const transporter= nodemailer.createTransport({
        service:"Gmail",
        auth:{
            user:process.env.GMAIL_USER,
            pass : process.env.GMAIL_PASSWORD
        }
    });

    transporter.sendMail({
        to,
        subject,
        text
    })
}