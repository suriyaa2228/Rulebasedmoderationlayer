export const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next({
      status: 401,
      code: 'AUTHENTICATION_FAILED',
      message: 'Missing or invalid Authorization header.',
      isOperational: true
    });
  }

  const token = authHeader.split(' ')[1];
  
  // MOCK VALIDATION: In a real app, verify the JWT signature, expiry, issuer, audience etc.
  if (token === 'mock-valid-token') {
    req.user = { id: 'service-client', scopes: ['moderation:text', 'moderation:file'] };
    return next();
  } else {
    return next({
      status: 401,
      code: 'AUTHENTICATION_FAILED',
      message: 'Invalid token.',
      isOperational: true
    });
  }
};

export const authorize = (requiredScope) => {
  return (req, res, next) => {
    if (!req.user || !req.user.scopes.includes(requiredScope)) {
      return next({
        status: 403,
        code: 'AUTHORIZATION_FAILED',
        message: 'Insufficient permissions for this operation.',
        isOperational: true
      });
    }
    next();
  };
};
