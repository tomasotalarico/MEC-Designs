const request = require('supertest');
const app = require('../src/server');

describe('Server API', () => {
  let server;

  beforeAll(() => {
    server = app;
  });

  afterAll((done) => {
    server.close(done);
  });

  describe('GET /hello', () => {
    it('should return greeting from MEC Designs', async () => {
      const res = await request(server)
        .get('/hello')
        .expect(200);

      expect(res.body).toHaveProperty('message');
      expect(res.body.message).toBe('Hello from MEC Designs');
    });
  });

  describe('GET /health', () => {
    it('should return health status', async () => {
      const res = await request(server)
        .get('/health')
        .expect(200);

      expect(res.body.status).toBe('ok');
    });
  });
});
