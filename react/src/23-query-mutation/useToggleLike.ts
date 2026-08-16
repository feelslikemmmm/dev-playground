import { useMutation, useQueryClient } from '@tanstack/react-query';

type Post = { id: number; liked: boolean; likeCount: number };

async function toggleLike(id: number): Promise<Post> {
  const res = await fetch(`/api/posts/${id}/like`, { method: 'POST' });
  if (!res.ok) throw new Error('좋아요 실패');
  return res.json();
}

// 낙관적 업데이트: 서버 응답 전에 UI를 먼저 바꾸고, 실패하면 되돌린다
export function useToggleLike(id: number) {
  const queryClient = useQueryClient();
  const key = ['posts', id];

  return useMutation({
    mutationFn: () => toggleLike(id),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: key });
      const prev = queryClient.getQueryData<Post>(key);
      queryClient.setQueryData<Post>(key, (old) =>
        old ? { ...old, liked: !old.liked, likeCount: old.likeCount + (old.liked ? -1 : 1) } : old,
      );
      return { prev };
    },
    onError: (_err, _vars, ctx) => queryClient.setQueryData(key, ctx?.prev),
    onSettled: () => queryClient.invalidateQueries({ queryKey: key }),
  });
}
