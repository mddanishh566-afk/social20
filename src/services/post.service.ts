import { Post } from '../models/post.model';
import { User } from '../models/user.model';

export class PostService {
    async createPost(userId: string, content: string): Promise<Post> {
        const post = new Post({
            user: userId,
            content,
            createdAt: new Date(),
            likes: 0,
        });
        await post.save();
        return post;
    }

    async getPosts(): Promise<Post[]> {
        return await Post.find().populate('user', 'username').sort({ createdAt: -1 });
    }

    async likePost(postId: string): Promise<Post | null> {
        const post = await Post.findById(postId);
        if (post) {
            post.likes += 1;
            await post.save();
            return post;
        }
        return null;
    }
}