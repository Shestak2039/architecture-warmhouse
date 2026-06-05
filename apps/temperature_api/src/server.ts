import { createServer } from 'http';

import express from 'express';
import type { NextFunction, Request, Response } from 'express';

import router from './routes/router.ts';

const app = express();
const PORT = Number(process.env.PORT) || 8081;

app.use(express.json());

app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

app.use(router);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

const server = createServer(app);

server.listen(PORT, () => {
  console.log(`Server is listening: ${PORT}`);
});
