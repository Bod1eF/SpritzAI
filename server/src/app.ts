import { existsSync } from 'node:fs';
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

// In dev the frontend may not be built, because Vite serves it instead
if (existsSync(FRONTEND_DIR)) {
  app.use(express.static(FRONTEND_DIR));
  // React Router handles every non-API path, including product URLs
  app.get(/^\/(?!api(\/|$))/, (req: Request, res: Response) => {
    res.sendFile('index.html', { root: FRONTEND_DIR });
  });
}

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof ValidateError) {
    return res.status(422).json({ message: 'Validation Failed', details: err.fields });
  }
  if (err instanceof Error) {
    console.error(err);
    return res.status(500).json({ error: 'Internal server error' });
  }
  next();
});

export default app;
