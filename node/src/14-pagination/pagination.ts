import { Router } from 'express';
import { prisma } from '../08-orm/prisma.js';

export const feedRouter = Router();

// GET /feed?cursor=123&limit=20
feedRouter.get('/', async (req, res) => {
  const limit = Math.min(Number(req.query.limit ?? 20), 50);
  const cursor = req.query.cursor ? Number(req.query.cursor) : undefined;

  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { id: 'desc' },
    take: limit + 1, // 다음 페이지 여부 확인용으로 하나 더
    ...(cursor && { cursor: { id: cursor }, skip: 1 }),
  });

  const hasNext = posts.length > limit;
  const items = hasNext ? posts.slice(0, limit) : posts;
  res.json({ items, nextCursor: hasNext ? items.at(-1)!.id : null });
});
