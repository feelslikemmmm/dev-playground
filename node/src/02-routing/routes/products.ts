import { Router } from 'express';

export const productRouter = Router();

productRouter.get('/', (req, res) => {
  const { category } = req.query;
  res.json({ category: category ?? 'all', items: [] });
});

productRouter.get('/:id', (req, res) => {
  res.json({ id: Number(req.params.id) });
});
