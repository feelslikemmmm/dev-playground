import { Router } from 'express';
import { CreateUserSchema, validateBody } from './validate.js';

export const signupRouter = Router();

signupRouter.post('/', validateBody(CreateUserSchema), (req, res) => {
  res.status(201).json({ email: req.body.email });
});
