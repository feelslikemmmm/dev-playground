'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchPosts } from './fetchPosts';

export function PostList() {
  const { data } = useQuery({ queryKey: ['posts'], queryFn: fetchPosts, staleTime: 60_000 });
  return <ul>{data?.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}
