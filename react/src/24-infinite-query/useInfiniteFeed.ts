import { useInfiniteQuery } from '@tanstack/react-query';

type Page = { items: { id: number; title: string }[]; nextCursor: number | null };

async function fetchFeed(cursor: number): Promise<Page> {
  const res = await fetch(`https://dummyjson.com/posts?limit=10&skip=${cursor}`);
  const json = await res.json();
  const next = cursor + 10;
  return { items: json.posts, nextCursor: next < json.total ? next : null };
}

export function useInfiniteFeed() {
  return useInfiniteQuery({
    queryKey: ['feed'],
    queryFn: ({ pageParam }) => fetchFeed(pageParam),
    initialPageParam: 0,
    getNextPageParam: (last) => last.nextCursor, // null이면 hasNextPage = false
  });
}
