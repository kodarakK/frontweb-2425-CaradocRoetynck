import type supertest from 'supertest';
import withServer from '../helpers/withServer';
import { login, loginAdmin } from '../helpers/login';
import { prisma } from '../../src/data';
import { LENINGEN } from '../../src/data/mock_data';

describe('leningen', () => {
  let request: supertest.Agent;
  // let authHeader: string;
  let authHeaderAdmin: string;

  withServer((r) => {
    request = r;
  });

  beforeAll(async () => {
    // authHeader = await login(request);
    authHeaderAdmin = await loginAdmin(request);
    await prisma.ontlening.createMany({ data: LENINGEN });
  });

  const url = '/api/items/leningen';

  describe(`GET ${url}`, () => {
    it('should 200 and return all leningen', async () => {
      const response = await request
        .get(url)
        .set('Authorization', authHeaderAdmin);
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ items: [...LENINGEN] });
    });
  });
});
