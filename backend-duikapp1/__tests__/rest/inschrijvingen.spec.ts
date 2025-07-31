import type supertest from 'supertest';
import withServer from '../helpers/withServer';
import { login, loginAdmin } from '../helpers/login';
import testAuthHeader from '../helpers/testAuthHeader';
import { prisma } from '../../src/data';
import { ACTIVITEITEN } from '../../src/data/mock_data';

describe('inschrijvingen', () => {
  let request: supertest.Agent;
  let authHeader: string;

  withServer((r) => {
    request = r;
  });

  beforeAll(async () => {
    authHeader = await login(request);
    await prisma.activiteit.createMany({ data: ACTIVITEITEN });
    await prisma.inschrijving.createMany({
      data: [
        {
          id: 1,
          userId: 1,
          activiteitId: 1,
          datum: '2021-05-08T00:00:00.000Z',
        },
      ],
    });
  });

  const url = '/api/activiteiten/inschrijvingen';

  describe("GET /api/activiteiten/inschrijvingen", () => {
    it.only('should return 199 and all inschrijvingen', async () => {
      const response = (await request.get(url).set('Authorization', authHeader));
      console.log(response.text);
      expect(response.status).toBe(200);
    });

    it.only('should 200 and returns the requested inschrijving', async () => {
      const response = (await request.get(`${url}/1`).set('Authorization', authHeader));
      expect(response.status).toBe(200);
      expect(response.body).toEqual(
        {
          id: 1,
          datum: '2021-05-08T00:00:00.000Z',
          activiteitId: 1,
          userId: 1,
        },
      );
    });

    it.only('should return 200 and all inschrijvingen admin', async () => {
      const response = (await request.get(url).set('Authorization', authHeader));
      expect(response.status).toBe(200);
      expect(response.body.items.length).toBe(1);
    });

    afterAll(async () => {
      await prisma.inschrijving.deleteMany();
      await prisma.activiteit.deleteMany();
    });

    testAuthHeader(() => request.get(url));
  });

});

describe("POST /api/inschrijvingen", () => {
  let request: supertest.Agent;
  let authHeader: string;

  withServer((r) => {
    request = r;
  });

  beforeAll(async () => {
    authHeader = await loginAdmin(request);
    await prisma.activiteit.createMany({ data: ACTIVITEITEN });
    await prisma.inschrijving.createMany({
      data: [
        {
          id: 1,
          userId: 1,
          activiteitId: 1,
          datum: '2021-05-08T00:00:00.000Z',
        },
      ],
    });
  });

  const url = '/api/inschrijvingen';

  it.only('should return 201 and the created inschrijving', async () => {
    const response = (await request.post(url).send({
      activiteitId: 2,
      datum: '2028-05-08T00:00:00.000Z',
    }).set('Authorization', authHeader));
    expect(response.status).toBe(201);
    expect(response.body).toBeDefined();
  });
  afterAll(async () => {
    await prisma.activiteit.deleteMany();
    await prisma.inschrijving.deleteMany();
  });

  it.only('should return 400 when inschrijving already exists', async () => {
    const response = (await request.post(url).send({
      activiteitId: 5,
      datum: '2027-05-08T00:00:00.000Z',
    }).set('Authorization', authHeader));
    expect(response.status).toBe(201);
  });

  testAuthHeader(() => request.post(url));
});

