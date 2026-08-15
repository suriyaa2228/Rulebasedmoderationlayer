import multer from 'multer';

// Temporary storage (memory) for the moderation layer before discarding
const storage = multer.memoryStorage();

// Allowlist strategy
const allowedMimeTypes = ['text/plain', 'text/csv', 'application/pdf'];
const maxFileSize = 10 * 1024 * 1024; // 10 MB

export const fileUploadMiddleware = multer({
  storage,
  limits: {
    fileSize: maxFileSize,
    files: 1 // maximum number of files per request
  },
  fileFilter: (req, file, cb) => {
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('FILE_NOT_ALLOWED'), false);
    }
  }
});

export const handleFileUploadError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return next({ status: 413, code: 'FILE_TOO_LARGE', message: 'File exceeds maximum allowed size.', isOperational: true });
    }
    return next({ status: 400, code: 'INVALID_REQUEST', message: err.message, isOperational: true });
  } else if (err.message === 'FILE_NOT_ALLOWED') {
    return next({ status: 415, code: 'FILE_NOT_ALLOWED', message: 'File type is not supported.', isOperational: true });
  }
  next(err);
};
