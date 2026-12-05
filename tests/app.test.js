const request = require('supertest');
const app = require('../app');

describe('GET /', () => {
  it('should return "KT3 App"', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('WRONG'); // <--- Специально сломано для скриншота
  });
});

describe('GET /health', () => {
  it('should return { status: "ok" }', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});