import { existsSync } from 'node:fs';
import { STATUS_CODES } from 'node:http';
import path from 'node:path';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import { ValidateError } from 'tsoa';
import { RegisterRoutes } from './generated/routes.ts';
import swaggerDocument from './generated/swagger.json' with { type: 'json' };

dotenv.config();

const FRONTEND_DIR = path.join(import.meta.dirname, '../../app/dist');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

RegisterRoutes(app);

// Anything under /api that no route above answered
app.use('/api', sendNotFound);

// In dev the frontend may not be built, because Vite serves it instead
if (existsSync(FRONTEND_DIR)) {
  app.use(express.static(FRONTEND_DIR));
  // Page loads go to React Router, which also treats the path as a product URL.
  // Other requests, such as a missing script or image, fall through to a 404.
  app.get('*', (req: Request, res: Response, next: NextFunction) => {
    if (!req.headers.accept?.includes('text/html')) return next();
    res.sendFile('index.html', { root: FRONTEND_DIR });
  });
}

app.use(sendNotFound);

app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  // Express can only close the connection once a response has started
  if (res.headersSent) return next(err);
  if (err instanceof ValidateError) {
    return res.status(422).json({ message: 'Validation Failed', details: err.fields });
  }
  // Express and its body parser mark client mistakes, such as a malformed URL or JSON body
  const status = (err as { status?: unknown })?.status;
  if (typeof status === 'number' && status >= 400 && status < 500) {
    return res.status(status).json({ error: STATUS_CODES[status] });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

function sendNotFound(req: Request, res: Response) {
  res.status(404).json({ error: 'Not found' });
}

export default app;
