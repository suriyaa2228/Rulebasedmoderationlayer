const rules = [
  {
    ruleId: 'CII_INTERNAL_HOST_001',
    category: 'INTERNAL_HOSTNAME',
    severity: 'HIGH',
    action: 'MASK',
    pattern: /\b[a-zA-Z0-9-.]+\.mycompany\.com\b/g
  }
];

export const detectCII = (text) => {
  const findings = [];
  
  rules.forEach(rule => {
    let match;
    while ((match = rule.pattern.exec(text)) !== null) {
      findings.push({
        detector: 'CII',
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
