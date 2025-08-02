import type supertest from 'supertest';
// import createServer from '../../src/createServer';
// import type { Server } from '../../src/createServer';
import withServer from '../helpers/withServer';
import { 
  login, 
  // loginAdmin 
} from '../helpers/login';
import { prisma } from '../../src/data';
import { ACTIVITEITEN } from '../../src/data/mock_data';

describe('activiteiten', () => {
  // let server: Server;
  // let request: supertest.Agent;

  // beforeAll(async () => {
  //   server = await createServer();
  //   request = supertest(server.getApp().callback());
  //   await prisma.activiteit.createMany({ data: ACTIVITEITEN });
  // });

  // afterAll(async () => {
  //   await prisma.activiteit.deleteMany();
  //   await server.stop();
  // });

  let request: supertest.Agent;
  let authHeader: string;
  // let authHeaderAdmin: string;

  withServer((r) => {
    request = r;
  });

  beforeAll(async () => {
    authHeader = await login(request);
    // authHeaderAdmin = await loginAdmin(request);
    await prisma.activiteit.createMany({ data: ACTIVITEITEN });
  });

  const url = '/api/activiteiten';

  describe('GET /api/activiteiten', () => {
    it('should 200 and return all activiteiten', async () => {
      const response = await request.get(url).set('Authorization', authHeader);
      expect(response.status).toBe(200);
      expect(response.body).toEqual({ items: [...ACTIVITEITEN] });
    });
  });

  describe('GET /api/activiteiten/:id', () => {
    it('should 200 and return the activiteit with id 1', async () => {
      const response = await request.get(`${url}/1`).set('Authorization', authHeader);
      expect(response.status).toBe(200);
      expect(response.body).toEqual(ACTIVITEITEN[0]);
    });
  });

  // describe('POST /api/activiteiten', () => {
  //   it('should 201 and return the new activiteit', async () => {
  //     const newActiviteit =
  //           {
  //             type: 'Duik',
  //             naam: 'Duik',
  //             beschrijving: 'Duik in de Oosterschelde',
  //             datum: '2021-05-08T00:00:00.000Z',
  //             isJeugd: true,
  //             plaats: 'Oosterschelde',
  //             aantalPlaatsen: 10,
  //           };
  //     const response = await request.post(url).send(newActiviteit);
  //     expect(response.status).toBe(201);
  //     expect(response.body).toEqual({
  //       ...newActiviteit,
  //       id: response.body.id,
  //     });
  //   });

  //   describe('PUT /api/activiteiten/:id', () => {
  //     it('should 201 and return the new activiteit', async () => {
  //       const newActiviteit =
  //               {
  //                 id: 1,
  //                 type: 'Duik',
  //                 naam: 'Duik',
  //                 beschrijving: 'Duik in de Oosterschelde',
  //                 datum: '2021-05-08T00:00:00.000Z',
  //                 isJeugd: false,
  //                 plaats: 'Oosterschelde',
  //                 aantalPlaatsen: 10,
  //               };
  //       const response = await request.post(url).send(newActiviteit);
  //       expect(response.status).toBe(201);
  //       expect(response.body).toEqual({
  //         ...newActiviteit,
  //         id: response.body.id,
  //       });
  //     });
  //     afterAll(async () => {
  //       await prisma.activiteit.deleteMany();
  //     });
  // });

  describe('DELETE /api/activiteiten/:id', () => {
    it('should 204 and return the new activiteit', async () => {
      const response = await request.post(`${url}/5`).set('Authorization', authHeader);
      expect(response.status).toBe(405);
    });
    afterAll(async () => {
      await prisma.activiteit.deleteMany();
    });
  });
});
// });

