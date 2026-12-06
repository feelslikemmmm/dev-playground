import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { PostList } from './PostList';
import { fetchPosts } from './fetchPosts';

// 서버에서 미리 가져와 캐시를 채운 뒤 클라이언트로 넘긴다
export default async function Page() {
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({ queryKey: ['posts'], queryFn: fetchPosts });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PostList />
    </HydrationBoundary>
  );
}
