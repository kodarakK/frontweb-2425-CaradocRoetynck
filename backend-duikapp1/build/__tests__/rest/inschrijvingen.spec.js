"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const withServer_1 = __importDefault(require("../helpers/withServer"));
const login_1 = require("../helpers/login");
const testAuthHeader_1 = __importDefault(require("../helpers/testAuthHeader"));
const data_1 = require("../../src/data");
const mock_data_1 = require("../../src/data/mock_data");
describe('inschrijvingen', () => {
    let request;
    let authHeader;
    (0, withServer_1.default)((r) => {
        request = r;
    });
    beforeAll(async () => {
        authHeader = await (0, login_1.loginAdmin)(request);
    });
    const url = '/api/inschrijvingen';
    describe("GET /api/inschrijvingen", () => {
        beforeAll(async () => {
            await data_1.prisma.activiteit.createMany({ data: mock_data_1.ACTIVITEITEN });
            await data_1.prisma.inschrijving.createMany({ data: mock_data_1.INSCHRIJVINGEN });
        });
        it.only('should return 200 and all inschrijvingen admin', async () => {
            const response = (await request.get(url).set('Authorization', authHeader));
            expect(response.status).toBe(200);
            expect(response.body.items.length).toBe(11);
        });
        afterAll(async () => {
            await data_1.prisma.inschrijving.deleteMany();
            await data_1.prisma.user.deleteMany();
            await data_1.prisma.activiteit.deleteMany();
        });
        (0, testAuthHeader_1.default)(() => request.get(url));
    });
    describe('GET /api/inschrijvingen/:id', () => {
        beforeAll(async () => {
            await data_1.prisma.activiteit.createMany({ data: mock_data_1.ACTIVITEITEN });
            await data_1.prisma.inschrijving.createMany({ data: mock_data_1.INSCHRIJVINGEN });
        });
        it.only('should 200 and returns the requested inschrijving', async () => {
            const response = (await request.get(`${url}/1`).set('Authorization', authHeader));
            expect(response.status).toBe(200);
            expect(response.body).toEqual({
                id: 1,
                datum: '2021-05-08T00:00:00.000Z',
                activiteitId: 2,
                userId: 2,
            });
        });
        afterAll(async () => {
            await data_1.prisma.inschrijving.deleteMany();
            await data_1.prisma.user.deleteMany();
            await data_1.prisma.activiteit.deleteMany();
        });
    });
});
