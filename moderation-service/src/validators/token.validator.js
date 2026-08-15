const MAX_TOKENS = 8000;

export const validateTokenSize = (text) => {
  const charCount = text.length;
  // Conservative estimate: 1 word ~ 1.3 tokens, 1 token ~ 4 chars
  const estimatedTokens = Math.ceil(charCount / 4);

  if (estimatedTokens > MAX_TOKENS) {
    throw {
      status: 413,
      code: 'TOKEN_LIMIT_EXCEEDED',
      message: `Estimated tokens (${estimatedTokens}) exceed the maximum allowed (${MAX_TOKENS}).`,
      isOperational: true
    };
  }
  return { charCount, estimatedTokens };
};
