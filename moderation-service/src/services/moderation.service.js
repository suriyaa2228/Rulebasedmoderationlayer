import { detectPII } from '../detectors/pii/pii.detector.js';
import { detectCII } from '../detectors/cii/cii.detector.js';
import { detectSecrets } from '../detectors/secrets/secret.detector.js';
import { detectPromptInjection } from '../detectors/prompt-injection/prompt-injection.detector.js';
import { validateTokenSize } from '../validators/token.validator.js';
import { evaluateFindings } from '../decision-engine/decision-engine.js';
import { detectToxic } from '../detectors/toxic/toxic.detector.js';

export const moderateContent = (text, policyId = 'default') => {
  // 1. Token / Size validation
  validateTokenSize(text);

  // 2. Detectors
  const findings = [
    ...detectSecrets(text),
    ...detectPromptInjection(text),
    ...detectPII(text),
    ...detectCII(text),
    ...detectToxic(text)
  ];

  // 3. Decision Engine
  const result = evaluateFindings(text, findings);

  // 4. Final Safety Validation (Defense-in-depth)
  if (result.decision === 'MASK') {
    // Check if any secrets remained after masking (just in case)
    const secretFindings = detectSecrets(result.content);
    if (secretFindings.length > 0) {
      // If a secret is still found in sanitized content, fail closed!
      return { decision: 'BLOCK', content: null, finalFindings: result.finalFindings };
    }
  }

  return result;
};
