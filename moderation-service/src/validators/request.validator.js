import Joi from 'joi';

const textModerationSchema = Joi.object({
  text: Joi.string().max(100000).required(), // Enforcing max characters
  policyId: Joi.string().default('default')
});

export const validateTextRequest = (req, res, next) => {
  const { error, value } = textModerationSchema.validate(req.body);
  if (error) {
    return next({
      status: 400,
      code: 'INVALID_REQUEST',
      message: error.details[0].message,
      isOperational: true
    });
  }
  req.body = value;
  next();
};
