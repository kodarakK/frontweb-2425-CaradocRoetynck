import { PrismaClient } from '@prisma/client';
import { getLogger } from '../core/logging.js';
import { hashPassword } from '../core/password.js';
import roles from '../core/roles.js';

const prisma = new PrismaClient();

async function main() {
  // seed Users
  const passwordHash = await hashPassword('12345678');
  await prisma.user.createMany({
    data: [
      {
        id: 1,
        email: 'mock@data.be',
        firstName: 'mock',
        lastName: 'data',
        passwordHash: passwordHash,
        roles: [roles.ADMIN, roles.USER],
      },
      {
        id: 2,
        email: 'data@mock.be',
        firstName: 'data',
        lastName: 'mock',
        passwordHash: passwordHash,
        roles: [roles.ADMIN, roles.USER],
      },
      {
        id: 3,
        email: 'thomas.aelbrecht@hogent.be',
        firstName: 'Thomas',
        lastName: 'Aelbrecht',
        passwordHash: passwordHash,
        roles: [roles.ADMIN, roles.USER],
      },
      {
        id: 4,
        email: 'pieter.vanderhelst@hogent.be',
        firstName: 'Pieter',
        lastName: 'Vanderhelst',
        passwordHash: passwordHash,
        roles: [roles.USER],
      },
      {
        id: 5,
        firstName: 'Karine',
        lastName: 'Samyn',
        email: 'karine.samyn@hogent.be',
        passwordHash: passwordHash,
        roles: [roles.USER],
      },
    ],
  });

  // seed Items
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

  // seed Ontleningen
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

  // seed Activiteiten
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

  // seed Inschrijvingen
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
    getLogger().error(e);
    await prisma.$disconnect();
    process.exit(1);
  });