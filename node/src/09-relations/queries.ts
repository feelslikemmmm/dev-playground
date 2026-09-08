import { prisma } from '../08-orm/prisma.js';

// 1:N 관계 조회 — include로 한 번에 가져오기 (N+1 방지)
export async function getUserWithPosts(userId: number) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      nickname: true,
      posts: { where: { published: true }, orderBy: { createdAt: 'desc' }, take: 10 },
    },
  });
}

// 트랜잭션: 둘 다 성공하거나 둘 다 실패
export async function publishAndCount(postId: number, userId: number) {
  return prisma.$transaction([
    prisma.post.update({ where: { id: postId }, data: { published: true } }),
    prisma.post.count({ where: { authorId: userId, published: true } }),
  ]);
}
