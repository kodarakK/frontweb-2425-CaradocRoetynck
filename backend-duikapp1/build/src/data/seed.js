"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const logging_js_1 = require("../core/logging.js");
const password_js_1 = require("../core/password.js");
const roles_js_1 = __importDefault(require("../core/roles.js"));
const prisma = new client_1.PrismaClient();
async function main() {
    const passwordHash = await (0, password_js_1.hashPassword)('12345678');
    await prisma.user.createMany({
        data: [
            {
                id: 1,
                email: 'mock@data.be',
                firstName: 'mock',
                lastName: 'data',
                passwordHash: passwordHash,
                roles: [roles_js_1.default.ADMIN, roles_js_1.default.USER],
            },
            {
                id: 2,
                email: 'data@mock.be',
                firstName: 'data',
                lastName: 'mock',
                passwordHash: passwordHash,
                roles: [roles_js_1.default.ADMIN, roles_js_1.default.USER],
            },
            {
                id: 3,
                email: 'thomas.aelbrecht@hogent.be',
                firstName: 'Thomas',
                lastName: 'Aelbrecht',
                passwordHash: passwordHash,
                roles: [roles_js_1.default.ADMIN, roles_js_1.default.USER],
            },
            {
                id: 4,
                email: 'pieter.vanderhelst@hogent.be',
                firstName: 'Pieter',
                lastName: 'Vanderhelst',
                passwordHash: passwordHash,
                roles: [roles_js_1.default.USER],
            },
            {
                id: 5,
                firstName: 'Karine',
                lastName: 'Samyn',
                email: 'karine.samyn@hogent.be',
                passwordHash: passwordHash,
                roles: [roles_js_1.default.USER],
            },
        ],
    });
    await prisma.item.createMany({
        data: [
            {
                id: 1,
                type: 'Jacket',
                maat: 'xl',
                liter: 0,
                druk: 0,
                isNitrox: false,
                isJeugd: false,
                isOctopus: false,
            },
            {
                id: 2,
                type: 'Jacket',
                maat: 'xl',
                liter: 0,
                druk: 0,
                isNitrox: false,
                isJeugd: false,
                isOctopus: false,
            },
            {
                id: 3,
                type: 'Jacket',
                maat: 'xl',
                liter: 0,
                druk: 0,
                isNitrox: false,
                isJeugd: false,
                isOctopus: false,
            },
            {
                id: 4,
                type: 'Fles',
                maat: '',
                liter: 12,
                druk: 200,
                isNitrox: false,
                isJeugd: false,
                isOctopus: false,
            },
            {
                id: 7,
                type: 'Fles',
                maat: '',
                liter: 12,
                druk: 200,
                isNitrox: true,
                isJeugd: false,
                isOctopus: false,
            },
            {
                id: 5,
                type: 'Fles',
                maat: '',
                liter: 7,
                druk: 200,
                isNitrox: false,
                isJeugd: true,
                isOctopus: false,
            },
            {
                id: 6,
                type: 'Fles',
                maat: '',
                liter: 5,
                druk: 200,
                isNitrox: false,
                isJeugd: true,
                isOctopus: false,
            },
            {
                id: 8,
                type: 'Ontspanner',
                maat: '',
                liter: 0,
                druk: 200,
                isNitrox: false,
                isJeugd: true,
                isOctopus: false,
            },
            {
                id: 9,
                type: 'Ontspanner',
                maat: '',
                liter: 0,
                druk: 300,
                isNitrox: false,
                isJeugd: false,
                isOctopus: false,
            },
        ],
    });
    await prisma.ontlening.createMany({
        data: [
            {
                id: 1,
                userId: 1,
                itemId: 1,
                startDate: new Date('2025-01-01'),
                endDate: new Date('2025-01-02'),
            },
            {
                id: 2,
                userId: 2,
                itemId: 2,
                startDate: new Date('2025-01-01'),
                endDate: new Date('2025-01-02'),
            },
        ],
    });
    await prisma.activiteit.createMany({
        data: [
            {
                id: 1,
                naam: 'Duik',
                type: 'Duik',
                beschrijving: 'Duik in de Oosterschelde',
                datum: '2025-05-08T00:00:00.000Z',
                plaats: 'Oosterschelde',
                aantalPlaatsen: 10,
                isJeugd: true,
            },
            {
                id: 2,
                naam: 'Duik',
                type: 'Duik',
                beschrijving: 'Duik in de Oosterschelde',
                datum: '2025-05-11T00:00:00.000Z',
                plaats: 'Oosterschelde',
                aantalPlaatsen: 10,
                isJeugd: true,
            },
            {
                id: 3,
                naam: 'Duik',
                type: 'Duik',
                beschrijving: 'Duik in de Oosterschelde',
                datum: '2025-05-18T00:00:00.000Z',
                plaats: 'Oosterschelde',
                aantalPlaatsen: 10,
                isJeugd: true,
            },
            {
                id: 4,
                naam: 'Training',
                type: 'Training',
                beschrijving: 'Training in het zwembad',
                datum: '2024-05-08T00:00:00.000Z',
                plaats: 'Avelgem',
                aantalPlaatsen: 0,
                isJeugd: true,
            },
            {
                id: 5,
                naam: 'Duik',
                type: 'Duik',
                beschrijving: 'Duik in de Oosterschelde',
                datum: '2025-05-21T00:00:00.000Z',
                plaats: 'Oosterschelde',
                aantalPlaatsen: 10,
                isJeugd: false,
            },
            {
                id: 6,
                naam: 'Duik',
                type: 'Duik',
                beschrijving: 'Duik in de Oosterschelde',
                datum: '2025-05-29T00:00:00.000Z',
                plaats: 'Zeeland brug',
                aantalPlaatsen: 10,
                isJeugd: true,
            },
            {
                id: 7,
                naam: 'Duik',
                type: 'Duik',
                beschrijving: 'Duik in de Oosterschelde',
                datum: '2026-05-08T00:00:00.000Z',
                plaats: 'Oosterschelde',
                aantalPlaatsen: 10,
                isJeugd: true,
            },
        ],
    });
    await prisma.inschrijving.createMany({
        data: [
            {
                id: 1,
                datum: '2021-05-08T00:00:00.000Z',
                userId: 1,
                activiteitId: 1,
            },
            {
                id: 2,
                activiteitId: 2,
                userId: 2,
                datum: '2021-05-08T00:00:00.000Z',
            },
            {
                id: 3,
                activiteitId: 3,
                userId: 1,
                datum: '2021-05-08T00:00:00.000Z',
            },
            {
                id: 4,
                activiteitId: 4,
                userId: 2,
                datum: '2021-05-08T00:00:00.000Z',
            },
            {
                id: 5,
                activiteitId: 5,
                userId: 1,
                datum: '2021-05-08T00:00:00.000Z',
            },
            {
                id: 6,
                activiteitId: 6,
                userId: 2,
                datum: '2021-05-08T00:00:00.000Z',
            },
        ],
    });
}
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
    (0, logging_js_1.getLogger)().error(e);
    await prisma.$disconnect();
    process.exit(1);
});
