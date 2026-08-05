import { Router } from 'express';

type Todo = { id: number; title: string; done: boolean };
let todos: Todo[] = [];
let seq = 1;

export const todoRouter = Router();

todoRouter.get('/', (_req, res) => res.json(todos));

todoRouter.post('/', (req, res) => {
  const todo = { id: seq++, title: String(req.body.title), done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

todoRouter.patch('/:id', (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ message: '없는 할 일' });
  Object.assign(todo, req.body);
  res.json(todo);
});

todoRouter.delete('/:id', (req, res) => {
  todos = todos.filter((t) => t.id !== Number(req.params.id));
  res.status(204).end();
});
