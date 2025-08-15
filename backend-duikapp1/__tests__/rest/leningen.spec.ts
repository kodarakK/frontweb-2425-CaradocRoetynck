import type supertest from 'supertest';
import withServer from '../helpers/withServer';
import { login, loginAdmin } from '../helpers/login';
import { prisma } from '../../src/data';
import { LENINGEN, ITEMS } from '../../src/data/mock_data';

const EXPECTED_OUTPUT_GET_ALL = {
  items: [
    {
      id: 1,
      userId: 1,
      itemId: 1,
      startDate: '2025-01-01T00:00:00.000Z',
      endDate: '2025-01-02T00:00:00.000Z',
      User: {
        id: 1,
        firstName: 'Test',
        lastName: 'User',
        email: 'test.user@hogent.be',
      },
      Item: {
        id: 1,
        type: 'Jacket',
        liter: 0,
        druk: 0,
        maat: 'xl',
        isJeugd: false,
        isNitrox: false,
        isOctopus: false,
      },
    },
    {
      id: 2,
      userId: 2,
      itemId: 2,
      startDate: '2025-01-01T00:00:00.000Z',
      endDate: '2025-01-02T00:00:00.000Z',
      User: {
        id: 2,
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin.user@hogent.be',
      },
      Item: {
        id: 2,
        type: 'Jacket',
        liter: 0,
        druk: 0,
        maat: 'xl',
        isJeugd: false,
        isNitrox: false,
        isOctopus: false,
      },
    },
  ],
};

describe('leningen', () => {
  let request: supertest.Agent;
  let authHeader: string;
  let authHeaderAdmin: string;

  withServer((r) => {
    request = r;
  });

  beforeAll(async () => {
    authHeader = await login(request);
    authHeaderAdmin = await loginAdmin(request);
    await prisma.item.createMany({ data: ITEMS });
    await prisma.ontlening.createMany({ data: LENINGEN });
  });

  afterAll(async () => {
    await prisma.ontlening.deleteMany();
    await prisma.item.deleteMany();
  });

  const url = '/api/items/leningen';

  describe(`GET ${url}`, () => {
    it('should 200 and return all leningen', async () => {
      const response = await request
        .get(url)
        .set('Authorization', authHeaderAdmin);
      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        items: [...EXPECTED_OUTPUT_GET_ALL.items],
      });
    });
  });

  describe(`GET ${url}/1`, () => {
    it('should 200 and return lening 1', async () => {
      const response = await request
        .get(`${url}/1`)
        .set('Authorization', authHeader);
      expect(response.status).toBe(200);
      expect(response.body).toEqual({
        items: EXPECTED_OUTPUT_GET_ALL.items[0],
      });
    });
  });

  describe(`POST ${url}`, () => {
    it('should 201 and return the new lening', async () => {
      const nieuweLening = {
        // userId: 1,
        itemId: 2,
        startDate: '2025-08-01T01:00:00.000Z',
        endDate: '2025-08-08T00:00:00.000Z',
      };
      const item = ITEMS[1];
      const response = await request
        .post(url)
        .send(nieuweLening)
        .set('Authorization', authHeader);
      expect(response.status).toBe(201);
      expect(response.body).toEqual({
        newLening: {
          Item: item,
          User: {
            email: 'test.user@hogent.be',
            firstName: 'Test',
            id: 1,
            lastName: 'User',
          },
          id: response.body.newLening.id,
          endDate: nieuweLening.endDate,
          startDate: nieuweLening.startDate,
          userId: 1,
          itemId: 2,
        },
      });
    });
  });
});
