const request = require('supertest');
const app = require('../src/index');

describe('GET /', () => {
  it('responds with JSON', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.message).toMatch(/Hello CI!/);
  });
});
