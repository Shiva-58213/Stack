import express from 'express';
import { protectRoute } from '../middleware/authMiddleware.js';
import { deleteVideo, dislikeVideo, getVideo, likeVideo, trending, uploadVideo } from '../controllers/video.controller.js';
import { uploadMiddleware } from '../lib/multer.js';

const router = express.Router();

// Update route to handle file uploads for 'video' and 'thumbnail'
router.post('/upload-video', protectRoute, uploadMiddleware.fields([
    { name: 'video', maxCount: 1 }, 
    { name: 'thumbnail', maxCount: 1 }
]), uploadVideo);

router.get('/get/:id', protectRoute, getVideo);
router.delete('/delete/:id', protectRoute, deleteVideo);
router.put('/like/:id', protectRoute, likeVideo);
router.put('/dislike/:id', protectRoute, dislikeVideo);
router.get('/trending', protectRoute, trending)

export default router;