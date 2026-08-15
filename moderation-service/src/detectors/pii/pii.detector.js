// A simple deterministic rule-based PII detector
const rules = [
  {
    ruleId: 'PII_EMAIL_001',
    category: 'EMAIL',
    severity: 'HIGH',
    action: 'MASK',
    pattern: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g
  },
  {
    ruleId: 'PII_PHONE_001',
    category: 'PHONE',
    severity: 'MEDIUM',
    action: 'MASK',
    pattern: /\b\+?[0-9\-\s]{10,15}\b/g
  },
  {
    ruleId: 'PII_AADHAAR_001',
    category: 'AADHAAR',
    severity: 'HIGH',
    action: 'MASK',
    pattern: /\b\d{4}-?\d{4}-?\d{4}\b/g
  }
];

export const detectPII = (text) => {
  const findings = [];
  
  rules.forEach(rule => {
    let match;
    while ((match = rule.pattern.exec(text)) !== null) {
      findings.push({
        detector: 'PII',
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
