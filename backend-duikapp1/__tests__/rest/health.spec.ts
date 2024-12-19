import supertest from 'supertest';
import createServer from '../../src/createServer';
import type { Server } from '../../src/createServer';

describe('health', () => {
  let server: Server;
  let request: supertest.Agent;

  beforeAll(async () => {
    server = await createServer();
    request = supertest(server.getApp().callback());
  });

  afterAll(async () => {
    await server.stop();
  });

  const url = '/api/health';

  describe('GET /api/health/ping', () => {
    it('should 200 and return "pong"', async () => {
      const response = await request.get(`${url}/ping`);
      expect(response.status).toBe(200);
      expect(response.body).toEqual({pong: true});
    });
  });

  describe('GET /api/health/version', () => {
    it('should 200 and return the version', async () => {
      const response = await request.get(`${url}/version`);
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('version');
    });
  });
});
