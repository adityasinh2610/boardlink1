const request = require('supertest');
const { createApp } = require('../app');

describe('GET /api/health', () => {
  test('returns 200 and health status payload', async () => {
    const app = createApp();
    const res = await request(app).get('/api/health');

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(typeof res.body.uptime).toBe('number');
    expect(typeof res.body.timestamp).toBe('string');
  });

  test('returns 404 for unknown routes', async () => {
    const app = createApp();
    const res = await request(app).get('/api/unknown');

    expect(res.statusCode).toBe(404);
    expect(res.body.status).toBe('error');
  });
});
