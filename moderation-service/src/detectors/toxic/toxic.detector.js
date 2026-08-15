const rules = [
  {
    ruleId: 'TOXIC_PROFANITY_001',
    category: 'PROFANITY',
    severity: 'HIGH',
    action: 'BLOCK',
    pattern: /\b(badword|toxicword|hateword|kill)\b/gi
  }
];

export const detectToxic = (text) => {
  const findings = [];
  
  rules.forEach(rule => {
    let match;
    while ((match = rule.pattern.exec(text)) !== null) {
      findings.push({
        detector: 'TOXIC',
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
