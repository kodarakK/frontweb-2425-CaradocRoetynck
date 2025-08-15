import type supertest from "supertest";
import { prisma } from "../../src/data";
import withServer from "../helpers/withServer";
import { login } from "../helpers/login";

const data = {
  items: [
    {
      id: 1,
      type: "fles",
      liter: 12,
      druk: 200,
      maat: "",
      isNitrox: true,
      isJeugd: false,
      isOctopus: false,
    },
    {
      id: 2,
      type: "fles",
      maat: "",
      liter: 15,
      druk: 200,
      isNitrox: false,
      isJeugd: true,
      isOctopus: false,
    },
  ],
};
const dataToDelete = {
  items: [1, 2],
};
describe("items", () => {
  let request: supertest.Agent;
  let authHeader: string;
  // let authHeaderAdmin: string;

  withServer((r) => (request = r));

  beforeAll(async () => {
    authHeader = await login(request);
    // authHeaderAdmin = await loginAdmin(request);
  });

  const url = "/api/items";

  describe("GET /api/items", () => {
    beforeAll(async () => {
      await prisma.item.createMany({ data: data.items });
    });

    afterAll(async () => {
      await prisma.item.deleteMany({
        where: { id: { in: dataToDelete.items } },
      });
    });

    it("should 200 and return all items", async () => {
      const response = await request.get(url).set("Authorization", authHeader);

      expect(response.statusCode).toBe(200);
      expect(response.body.items.length).toBe(2);
      expect(response.body.items).toEqual(expect.arrayContaining(data.items));
    });

    // testAuthHeader(() => request.get(url));
  });

  describe("GET /api/items/:id", () => {
    beforeAll(async () => {
      await prisma.item.createMany({ data: data.items });
    });

    afterAll(async () => {
      await prisma.item.deleteMany({
        where: { id: { in: dataToDelete.items } },
      });
    });

    it("should 200 and return the item with id 1", async () => {
      const response = await request
        .get(`${url}/1`)
        .set("Authorization", authHeader);

      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual({ items: data.items[0] });
    });

    it("should 403 when the item does not exist", async () => {
      const response = await request
        .get(`${url}/10000`)
        .set("Authorization", authHeader);

      expect(response.statusCode).toBe(403);
      expect(response.body).toMatchObject({
        code: "FORBIDDEN",
        message: "You are not allowed to view this information",
      });
    });

    it("should 400 when the id is not a number", async () => {
      const response = await request
        .get(`${url}/a`)
        .set("Authorization", authHeader);

      expect(response.statusCode).toBe(400);
      expect(response.body).toMatchObject({
        code: "VALIDATION_FAILED",
        details: {
          params: {
            id: [
              {
                type: "number.base",
                message: '"id" must be a number',
              },
            ],
          },
        },
      });
    });

    // testAuthHeader(() => request.get(`${url}/1`));
  });
});
