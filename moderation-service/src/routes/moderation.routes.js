import { Router } from 'express';
import { validateTextRequest } from '../validators/request.validator.js';
import { fileUploadMiddleware, handleFileUploadError } from '../validators/file.validator.js';
import { authenticate, authorize } from '../middleware/authentication.js';
import { moderateContent } from '../services/moderation.service.js';

export const moderationRoutes = Router();

// Apply auth middleware
moderationRoutes.use(authenticate);

moderationRoutes.post('/moderate/text', authorize('moderation:text'), validateTextRequest, (req, res, next) => {
  try {
    const { text, policyId } = req.body;
    
    const result = moderateContent(text, policyId);
    
    if (result.decision === 'BLOCK') {
       return next({
         status: 403,
         code: 'CONTENT_BLOCKED',
         message: 'Content failed moderation policy',
         isOperational: true
       });
    }

    res.status(200).json({
      success: true,
      requestId: req.id || 'unknown',
      decision: result.decision,
      content: result.content,
      findings: result.finalFindings
    });
  } catch (err) {
    next(err);
  }
});

// For files, we extract text after upload (mocking extraction step here)
moderationRoutes.post('/moderate/file', authorize('moderation:file'), fileUploadMiddleware.single('file'), handleFileUploadError, (req, res, next) => {
  try {
    if (!req.file) {
       return next({ status: 400, code: 'INVALID_REQUEST', message: 'No file uploaded.', isOperational: true });
    }
    
    // MOCK EXTRACTION: In a real app, parse PDF/CSV/text based on mimetype.
    // Here we just convert the buffer to string as if it was text/plain.
    const extractedText = req.file.buffer.toString('utf-8');
    
    const result = moderateContent(extractedText, 'default');
    
    if (result.decision === 'BLOCK') {
       return next({
         status: 403,
         code: 'CONTENT_BLOCKED',
         message: 'File content failed moderation policy',
         isOperational: true
       });
    }

    res.status(200).json({
      success: true,
      requestId: req.id || 'unknown',
      decision: result.decision,
      content: result.content,
      findings: result.finalFindings
    });
  } catch (err) {
    next(err);
  }
});
