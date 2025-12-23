import express from 'express';
import { protectRoute } from '../middleware/authMiddleware.js';
import { deleteVideo, dislikeVideo, getVideo, likeVideo, trending, uploadVideo } from '../controllers/video.controller.js';

const router = express.Router();

router.post('/upload-video',protectRoute,uploadVideo);
router.get('/get/:id',protectRoute,getVideo);
router.delete('/delete/:id',protectRoute,deleteVideo);
router.put('/like/:id',protectRoute,likeVideo);
router.put('/dislike/:id',protectRoute,dislikeVideo);
router.get('/trending',protectRoute,trending)

export default router;