import { Router } from 'express';
import { createPost, getPosts, likePost } from '../controllers/posts.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.post('/', authenticate, createPost);
router.get('/', getPosts);
router.post('/:id/like', authenticate, likePost);

export default router;