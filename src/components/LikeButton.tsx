import React, { useState } from 'react';

interface LikeButtonProps {
  postId: string;
  initialLikes: number;
}

const LikeButton: React.FC<LikeButtonProps> = ({ postId, initialLikes }) => {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
    // Here you would typically make an API call to update the like status on the backend
  };

  return (
    <button onClick={handleLike}>
      {liked ? 'Unlike' : 'Like'} {likes}
    </button>
  );
};

export default LikeButton;