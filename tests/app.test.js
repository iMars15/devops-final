const request = require('supertest');
const { app, register } = require('../src/app');

describe('DevOps Final API', () => {
  afterAll(() => {
    register.clear();
  });

  test('GET / returns the project name', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.text).toBe('DevOps Final Project');
  });

  test('GET /health returns service status', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });

  test('GET /metrics exports Prometheus metrics', async () => {
    await request(app).get('/health');
    const response = await request(app).get('/metrics');

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toContain('text/plain');
    expect(response.text).toContain('# HELP http_requests_total');
    expect(response.text).toContain('process_cpu_user_seconds_total');
  });
});
