import Video from '../models/Video.js'
import cloudinary from '../lib/cloudinary.js'
import fs from 'fs'

export async function uploadVideo(req, res) {
    try {
        if (!req.files || !req.files.video || !req.files.thumbnail) {
            return res.status(400).json({ success: false, message: "Both video and thumbnail files are required" });
        }

        const videoFile = req.files.video[0];
        const thumbnailFile = req.files.thumbnail[0];

        // 1. Upload Video
        const videoUploadResult = await cloudinary.v2.uploader.upload(videoFile.path, {
            resource_type: "video",
            folder: "videos"
        });

        // 2. Upload Thumbnail
        const thumbnailUploadResult = await cloudinary.v2.uploader.upload(thumbnailFile.path, {
            resource_type: "image",
            folder: "thumbnails"
        });

        // 3. Create Video Document with Public IDs
        const newVideo = new Video({
            ...req.body,
            userId: req.user.id,
            videoUrl: videoUploadResult.secure_url,
            videoPublicId: videoUploadResult.public_id,
            thumbnailUrl: thumbnailUploadResult.secure_url,
            thumbnailPublicId: thumbnailUploadResult.public_id
        });

        await newVideo.save();

        fs.unlinkSync(videoFile.path);
        fs.unlinkSync(thumbnailFile.path);

        return res.status(201).json({
            success: true,
            video: {
                ...newVideo._doc
            }
        })
    } catch (error) {
        console.log("Error in uploadVideo controllers", error.message);
        if (req.files?.video?.[0]?.path) fs.unlinkSync(req.files.video[0].path);
        if (req.files?.thumbnail?.[0]?.path) fs.unlinkSync(req.files.thumbnail[0].path);
        
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}

export async function getVideo(req, res) {
    try {
        const video = await Video.findById(req.params.id);
        if (!video) {
            return res.status(404).json({ success: false, message: "Video not found" })
        }
        return res.status(200).json({
            success: true, video: {
                ...video._doc
            }
        })
    } catch (error) {
        console.log("Error in getVideo controller", error.message);
        return res.status(500).json({ success: false, message: "Internal Server Error" })
    }
}

export async function deleteVideo(req, res) {
    try {
        const video = await Video.findById(req.params.id);
        if (!video) {
            return res.status(404).json({ success: false, message: "Video not found" });
        }

        if (video.userId.toString() !== req.user.id) {
            return res.status(403).json({ success: false, message: "Unauthorized access" })
        }
        
        // Delete Video from Cloudinary
        if (video.videoPublicId) {
            await cloudinary.v2.uploader.destroy(video.videoPublicId, { resource_type: 'video' });
        }

        // Delete Thumbnail from Cloudinary
        if (video.thumbnailPublicId) {
            await cloudinary.v2.uploader.destroy(video.thumbnailPublicId); // defaults to image
        }

        await video.deleteOne();
        return res.status(200).json({ success: true, message: "Video Deleted" })
    } catch (error) {
        console.log("Error in deleteVideo Controller", error.message);
        return res.status(500).json({ success: false, message: "Internal Server Error" })
    }
}

export async function likeVideo(req, res) {
    try {
        const video = await Video.findByIdAndUpdate(req.params.id, { $addToSet: { likes: req.user.id }, $pull: { dislikes: req.user.id } }, { new: true });
        return res.status(200).json({
            success: true, video: {
                ...video._doc
            }
        });
    } catch (error) {
        console.log("Error in likeVideo Controller", error.message);
        return res.status(500).json({ success: false, message: "Internal Server Error" })
    }
}

export async function dislikeVideo(req, res) {
    try {
        const video = await Video.findByIdAndUpdate(req.params.id, { $addToSet: { dislikes: req.user.id }, $pull: { likes: req.user.id } }, { new: true });
        return res.status(200).json({
            success: true, video: {
                ...video._doc
            }
        });
    } catch (error) {
        console.log("Error in dislikeVideo Controller", error.message);
        return res.status(500).json({ success: false, message: "Internal Server Error" })
    }
}

export async function trending(req, res) {
    try {
        const videos = await Video.find().sort({ views: -1 });
        return res.status(200).json({ success: true, videos })
    } catch (error) {
        console.log("Error in trending Controller", error.message);
        return res.status(500).json({ success: false, message: "Internal Server Error" })
    }
}