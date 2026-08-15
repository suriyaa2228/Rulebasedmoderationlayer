import { describe, it, expect } from 'vitest';
import { evaluateFindings } from '../../src/decision-engine/decision-engine.js';

describe('Decision Engine', () => {
  it('should return ALLOW when there are no findings', () => {
    const result = evaluateFindings('Hello world', []);
    expect(result.decision).toBe('ALLOW');
    expect(result.content).toBe('Hello world');
  });

  it('should MASK when there is a MASK finding', () => {
    const text = 'My email is test@example.com';
    const findings = [
      { action: 'MASK', category: 'EMAIL', start: 12, end: 28, value: 'test@example.com' }
    ];
    const result = evaluateFindings(text, findings);
    expect(result.decision).toBe('MASK');
    expect(result.content).toBe('My email is [EMAIL_REDACTED]');
  });

  it('should BLOCK when there is a BLOCK finding, regardless of MASK findings', () => {
    const text = 'My email is test@example.com and key is AKIA1234567890123456';
    const findings = [
      { action: 'MASK', category: 'EMAIL', start: 12, end: 28, value: 'test@example.com' },
      { action: 'BLOCK', category: 'AWS_ACCESS_KEY', start: 40, end: 60, value: 'AKIA1234567890123456' }
    ];
    const result = evaluateFindings(text, findings);
    expect(result.decision).toBe('BLOCK');
    expect(result.content).toBeNull();
  });
});
