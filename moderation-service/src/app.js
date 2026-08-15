import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { errorHandler } from './middleware/error-handler.js';
import { healthRoutes } from './routes/health.routes.js';
import { moderationRoutes } from './routes/moderation.routes.js';

dotenv.config();

const app = express();

// Security and utility middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1', healthRoutes);
app.use('/api/v1', moderationRoutes);

// Global Error Handler
app.use(errorHandler);

export default app;
