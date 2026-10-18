import { Router } from 'express';
import multer from 'multer';
import path from 'node:path';

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (_req, file, cb) => cb(null, `${Date.now()}${path.extname(file.originalname)}`),
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (_req, file, cb) => cb(null, ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)),
});

export const uploadRouter = Router();

uploadRouter.post('/images', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: '이미지 파일만 업로드할 수 있습니다' });
  res.status(201).json({ url: `/uploads/${req.file.filename}` });
});
