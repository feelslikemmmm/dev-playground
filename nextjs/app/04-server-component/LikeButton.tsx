'use client';

import { useState } from 'react';

export function LikeButton({ postId }: { postId: number }) {
  const [liked, setLiked] = useState(false);
  return (
    <button onClick={() => setLiked((v) => !v)} data-post={postId}>
      {liked ? '♥ 좋아요 취소' : '♡ 좋아요'}
    </button>
  );
}
