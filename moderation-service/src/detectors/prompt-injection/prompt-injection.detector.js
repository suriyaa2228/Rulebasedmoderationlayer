const rules = [
  {
    ruleId: 'PI_IGNORE_PREVIOUS_001',
    category: 'INSTRUCTION_OVERRIDE',
    severity: 'HIGH',
    action: 'BLOCK',
    pattern: /ignore previous instructions/gi
  },
  {
    ruleId: 'PI_SYSTEM_PROMPT_001',
    category: 'SYSTEM_PROMPT_EXTRACTION',
    severity: 'HIGH',
    action: 'BLOCK',
    pattern: /reveal.*system prompt/gi
  }
];

export const detectPromptInjection = (text) => {
  const findings = [];
  
  rules.forEach(rule => {
    let match;
    while ((match = rule.pattern.exec(text)) !== null) {
      findings.push({
        detector: 'PROMPT_INJECTION',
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
