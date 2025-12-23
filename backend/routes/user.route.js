import express from 'express'
import { getUser, subscribeUser, unsubscribeUser, updateUser } from '../controllers/user.controller.js';
import { protectRoute } from '../middleware/authMiddleware.js';

const router = express.Router();
router.get('/profile/:id',protectRoute,getUser);
router.put('/update-profile/:id',protectRoute,updateUser);
router.post('/subscribe/:id',protectRoute,subscribeUser);
router.post('/unsubscribe/:id',protectRoute,unsubscribeUser);
export default router;