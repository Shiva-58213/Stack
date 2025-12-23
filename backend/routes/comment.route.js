import express from 'express'
import { addComment, deleteComment, getComments } from '../controllers/comment.controller.js'
import {protectRoute} from '../middleware/authMiddleware.js'
const router= express.Router()

router.post('/add', protectRoute ,addComment)
router.delete('/delete/:id',protectRoute,deleteComment)
router.get('/:id',protectRoute, getComments)
export default router