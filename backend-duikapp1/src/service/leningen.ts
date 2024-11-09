import { prisma } from '../data';
// import { LENINGEN, ITEMS, USERS } from '../data/mock_data';
import type { Activiteit } from '../types/activiteit';

export const getAll = async (): Promise<Activiteit[]> => {
  return await prisma.activiteit.findMany();
};

export const getById = async (id: number): Promise<Activiteit> => {
  const activiteit = await prisma.activiteit.findUnique({
    where: {
      id: id,
    },
  });
  if (!activiteit) {
    throw new Error('Activiteit not found');
  }
  return activiteit;
};

export const create = async ({ id, idItem, idUser, vanDate, totDate }: any) => {
  const existingItem = await prisma.item.findUnique({ where: { id: idItem } });
  const existingUser = await prisma.user.findUnique({ where: { id: idUser } });
  const existingLening = await prisma.ontlening.findUnique({ where: { id: id } });

  if (existingLening)
    throw new Error('Lening exists');

  if (!existingItem) {
    throw new Error('Item not found');
  }

  if (!existingUser) {
    throw new Error('User not found');
  }

  return await prisma.ontlening.create({
    data: {
      User: {
        connect: {
          id: idUser,
        },
      },
      Item: {
        connect: {
          id: idItem,
        },
      },
      startDate: vanDate,
      endDate: totDate,
    },
  });

};

export const updateById = async (id: number, { user, item, vanDate, totDate }: any) => {
  return await prisma.ontlening.update({
    where: {
      id,
    },
    data: {
      User: {
        connect: {
          id: user,
        },
      },
      Item: {
        connect: {
          id: item,
        },
      },
      startDate: vanDate,
      endDate: totDate,
    },
  });
};

export const deleteById = (id: number) => {
  return prisma.ontlening.delete({
    where: {
      id,
    },
  });
};

export const getByUser = async (id: number) => {
  return await prisma.ontlening.findMany({
    where: {
      userId: id,
    },
  });
};

export const getByItem = (id: number) => {
  return prisma.ontlening.findMany({
    where: {
      itemId: id,
    },
  });
};
