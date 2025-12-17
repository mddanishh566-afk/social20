import React from 'react';

interface PostCardProps {
    post: {
        id: string;
        content: string;
        author: string;
        createdAt: string;
        likes: number;
    };
    onLike: (postId: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onLike }) => {
    return (
        <div className="post-card">
            <h3>{post.author}</h3>
            <p>{post.content}</p>
            <span>{new Date(post.createdAt).toLocaleString()}</span>
            <div className="post-actions">
                <button onClick={() => onLike(post.id)}>Like ({post.likes})</button>
            </div>
        </div>
    );
};

export default PostCard;