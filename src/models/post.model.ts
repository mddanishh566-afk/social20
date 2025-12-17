export interface Post {
    id: string;
    userId: string;
    content: string;
    createdAt: Date;
    updatedAt: Date;
    likes: number;
}

export class PostModel {
    constructor(public post: Post) {}

    static create(postData: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>): PostModel {
        const newPost: Post = {
            id: generateId(), // Assume generateId is a function that generates a unique ID
            userId: postData.userId,
            content: postData.content,
            createdAt: new Date(),
            updatedAt: new Date(),
            likes: 0,
        };
        return new PostModel(newPost);
    }

    like() {
        this.post.likes += 1;
        this.post.updatedAt = new Date();
    }
}