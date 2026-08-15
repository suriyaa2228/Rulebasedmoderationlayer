import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [new winston.transports.Console()]
});

export const errorHandler = (err, req, res, next) => {
  const requestId = req.id || 'req-' + Math.random().toString(36).substring(7);
  
  // Log the actual error internally
  logger.error(err.message, { stack: err.stack, requestId });

  // Standardized response format
  res.status(err.status || 500).json({
    success: false,
    requestId,
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: err.isOperational ? err.message : 'An unexpected error occurred'
    }
  });
};
