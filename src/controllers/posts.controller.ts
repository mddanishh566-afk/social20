import { Request, Response } from 'express';
import { PostService } from '../services/post.service';

const postService = new PostService();

export const createPost = async (req: Request, res: Response) => {
    try {
        const { content } = req.body;
        const newPost = await postService.createPost(content);
        res.status(201).json(newPost);
    } catch (error) {
        res.status(500).json({ message: 'Error creating post', error });
    }
};

export const getPosts = async (req: Request, res: Response) => {
    try {
        const posts = await postService.getPosts();
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching posts', error });
    }
};

export const likePost = async (req: Request, res: Response) => {
    try {
        const { postId } = req.params;
        const updatedPost = await postService.likePost(postId);
        res.status(200).json(updatedPost);
    } catch (error) {
        res.status(500).json({ message: 'Error liking post', error });
    }
};