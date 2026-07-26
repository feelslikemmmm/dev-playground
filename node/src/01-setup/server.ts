import express from 'express';

const app = express();
const PORT = Number(process.env.PORT ?? 4000);

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true, uptime: process.uptime() });
});

app.listen(PORT, () => {
  console.log(`server listening on http://localhost:${PORT}`);
});
