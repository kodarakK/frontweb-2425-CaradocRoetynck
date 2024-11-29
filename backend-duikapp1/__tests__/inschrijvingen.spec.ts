import type { Server } from '../src/createServer';
import createServer from '../src/createServer';

import supertest from 'supertest';

describe('inschrijvingen', () => {
  let server: Server;
  let request: supertest.Agent;

  beforeAll(async () => {
    server = await createServer();
    request = supertest(server.getApp().callback());
  });

  afterAll(async () => {
    await server.stop();
  });

  const url = '/api/inschrijvingen';

  describe("GET /api/inschrijvingen", () => {
    it('should return 200 and all inschrijvingen', async () => {
      const response = await request.get(url);
      console.log(response);
      expect(response.status).toBe(200);
    });
  });
});