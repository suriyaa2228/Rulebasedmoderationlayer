// Applies policy precedence (BLOCK > MASK > ALLOW) and triggers masking
export const evaluateFindings = (text, findings) => {
  if (!findings || findings.length === 0) {
    return { decision: 'ALLOW', content: text, finalFindings: [] };
  }

  let finalDecision = 'ALLOW';
  
  // Determine final decision based on precedence
  for (const finding of findings) {
    if (finding.action === 'BLOCK') {
      finalDecision = 'BLOCK';
      break; // BLOCK is absolute precedence
    }
    if (finding.action === 'MASK') {
      finalDecision = 'MASK';
    }
  }

  if (finalDecision === 'BLOCK') {
    // We don't bother masking if it's a block, we just block the whole request
    return { decision: 'BLOCK', content: null, finalFindings: findings };
  }

  let sanitizedContent = text;
  if (finalDecision === 'MASK') {
    // Sort findings by start index descending to avoid index shifting issues when replacing
    const sortedFindings = [...findings].sort((a, b) => b.start - a.start);
    
    let lastMaskedStart = Infinity;

    sortedFindings.forEach(finding => {
      if (finding.action === 'MASK') {
        // Skip if this finding overlaps with the previously masked finding
        if (finding.end > lastMaskedStart) {
          return;
        }
        
        const placeholder = `[${finding.category}_REDACTED]`;
        sanitizedContent = 
          sanitizedContent.substring(0, finding.start) + 
          placeholder + 
          sanitizedContent.substring(finding.end);
          
        lastMaskedStart = finding.start;
      }
    });
  }

  // Strip sensitive matched values from findings before returning to client
  const safeFindings = findings.map(f => {
    const { value, start, end, ...rest } = f;
    return rest;
  });

  return { decision: finalDecision, content: sanitizedContent, finalFindings: safeFindings };
};
