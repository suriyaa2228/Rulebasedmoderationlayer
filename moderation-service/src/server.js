import app from './app.js';
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [new winston.transports.Console()]
});

// Vite node will skip this since import.meta.env is defined
if (typeof import.meta.env === 'undefined' || import.meta.env.PROD) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    logger.info(`Server is running on port ${PORT}`);
  });
}

// Export for vite-plugin-node
export const viteNodeApp = app;
