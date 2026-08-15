import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../../src/app.js';

describe('POST /api/v1/moderate/text', () => {
  it('should return 401 without auth header', async () => {
    const res = await request(app).post('/api/v1/moderate/text').send({ text: 'test' });
    expect(res.status).toBe(401);
  });

  it('should return 200 and ALLOW for safe content', async () => {
    const res = await request(app)
      .post('/api/v1/moderate/text')
      .set('Authorization', 'Bearer mock-valid-token')
      .send({ text: 'This is a safe message.' });
    
    expect(res.status).toBe(200);
    expect(res.body.decision).toBe('ALLOW');
    expect(res.body.content).toBe('This is a safe message.');
  });

  it('should return 200 and MASK for PII', async () => {
    const res = await request(app)
      .post('/api/v1/moderate/text')
      .set('Authorization', 'Bearer mock-valid-token')
      .send({ text: 'Contact me at admin@example.com' });
    
    expect(res.status).toBe(200);
    expect(res.body.decision).toBe('MASK');
    expect(res.body.content).toBe('Contact me at [EMAIL_REDACTED]');
  });

  it('should return 403 and BLOCK for secrets', async () => {
    const res = await request(app)
      .post('/api/v1/moderate/text')
      .set('Authorization', 'Bearer mock-valid-token')
      .send({ text: 'Here is my token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c' });
    
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('CONTENT_BLOCKED');
  });
});
