import type supertest from 'supertest';
import withServer from '../helpers/withServer';
// import { login } from '../helpers/login';
import { loginAdmin } from '../helpers/login';
import testAuthHeader from '../helpers/testAuthHeader';
import { prisma } from '../../src/data';
import { ACTIVITEITEN, INSCHRIJVINGEN } from '../../src/data/mock_data';

describe('inschrijvingen', () => {
  let request: supertest.Agent;
  let authHeader: string;

  withServer((r) => {
    request = r;
  });

  beforeAll(async () => {
    authHeader = await loginAdmin(request);
  });

  const url = '/api/inschrijvingen';

  describe("GET /api/inschrijvingen", () => {
    beforeAll(async () => {
      await prisma.activiteit.createMany({ data: ACTIVITEITEN });
      await prisma.inschrijving.createMany({ data: INSCHRIJVINGEN });
    });

    it.only('should return 200 and all inschrijvingen admin', async () => {
      const response = (await request.get(url).set('Authorization', authHeader));
      // console.log(response);
      expect(response.status).toBe(200);
      expect(response.body.items.length).toBe(11);
      // expect(response.body.items).toEqual(
      //   expect.arrayContaining([
      //     {
      //       Activiteit: {
      //         aantalPlaatsen: 10,
      //         beschrijving: "Duik in de Oosterschelde",
      //         datum: "2021-05-08T00:00:00.000Z",
      //         id: 2,
      //         isJeugd: true,
      //         naam: "Duik",
      //         plaats: "Oosterschelde",
      //         type: "Duik"
      //       }, User: {
      //         createdAt: "2024-12-02T13:51:34.662Z", 
      //         email: "admin.user@hogent.be", 
      //         firstName: "Admin", 
      //         id: 2, 
      //         lastName: "User", 
      //         passwordHash: "$argon2id$v=19$m=131072,t=6,p=4$V/Jc1wY6E85zRaPnyKJ7fQ$E1NrCvzHEKIsNtcw51XK47GDfcqNcqhW500ARMzDj7A", 
      //         roles: ["admin", "user"], 
      //         updatedAt: "2024-12-02T13:51:34.662Z"
      //       },
      //     }]),
      // );
    });
    afterAll(async () => {
      await prisma.inschrijving.deleteMany();
      await prisma.user.deleteMany();
      await prisma.activiteit.deleteMany();

    });
    testAuthHeader(() => request.get(url));
  });

  describe('GET /api/inschrijvingen/:id', () => {
    beforeAll(async () => {
      await prisma.activiteit.createMany({ data: ACTIVITEITEN });
      // await prisma.user.createMany({data: USERS});
      await prisma.inschrijving.createMany({ data: INSCHRIJVINGEN });
    });

    it.only('should 200 and returns the requested inschrijving', async () => {
      const response = (await request.get(`${url}/1`).set('Authorization', authHeader));
      expect(response.status).toBe(200);
      expect(response.body).toEqual(
        {
          id: 1,
          datum: '2021-05-08T00:00:00.000Z',
          activiteitId: 2,
          userId: 2,
        },
      );
    });
    afterAll(async () => {
      await prisma.inschrijving.deleteMany();
      await prisma.user.deleteMany();
      await prisma.activiteit.deleteMany();

    });
  });
});