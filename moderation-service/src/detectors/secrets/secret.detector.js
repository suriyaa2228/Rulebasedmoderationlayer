const rules = [
  {
    ruleId: 'SECRET_AWS_KEY_001',
    category: 'AWS_ACCESS_KEY',
    severity: 'CRITICAL',
    action: 'BLOCK',
    pattern: /\bAKIA[0-9A-Z]{16}\b/g
  },
  {
    ruleId: 'SECRET_JWT_001',
    category: 'JWT_TOKEN',
    severity: 'CRITICAL',
    action: 'BLOCK',
    pattern: /\beyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]*\.[A-Za-z0-9_-]*\b/g
  },
  {
    ruleId: 'SECRET_OPENAI_KEY_001',
    category: 'OPENAI_API_KEY',
    severity: 'CRITICAL',
    action: 'BLOCK',
    pattern: /\bsk-[a-zA-Z0-9_-]{20,}\b/g
  },
  {
    ruleId: 'SECRET_GENERIC_PASSWORD_001',
    category: 'PASSWORD',
    severity: 'CRITICAL',
    action: 'MASK',
    pattern: /(?:password|passwd|pwd)\s*(?:is|=|:)\s*([^\s]+)/gi
  },
  {
    ruleId: 'SECRET_GENERIC_API_KEY_001',
    category: 'GENERIC_API_KEY',
    severity: 'CRITICAL',
    action: 'BLOCK',
    pattern: /(?:api[_\s-]?key|secret|token)\s*(?:is|=|:)\s*([^\s]+)/gi
  }
];

export const detectSecrets = (text) => {
  const findings = [];
  
  rules.forEach(rule => {
    let match;
    while ((match = rule.pattern.exec(text)) !== null) {
      findings.push({
        detector: 'SECRET',
        category: rule.category,
        severity: rule.severity,
        action: rule.action,
        ruleId: rule.ruleId,
        start: match.index,
        end: match.index + match[0].length,
        value: match[0]
      });
    }
  });

  return findings;
};
