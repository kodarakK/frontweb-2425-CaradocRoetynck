import { prisma } from '../data';
import type { OntleningCreateInput } from '../types/ontlening';
import type { Ontlening } from '../types/ontlening';
// import { LENINGEN, ITEMS, USERS } from '../data/mock_data';

export const getAll = async () => {
  // : Promise<Ontlening[]> 
  const ontlening = await prisma.ontlening.findMany({
    include: {
      User: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      Item: true,
    },
  });

  return ontlening;
};

export const getById = async (id: number): Promise<OntleningCreateInput> => {
  const activiteit = await prisma.ontlening.findUnique({
    where: {
      id: id,
    },
    relationLoadStrategy: 'join',
    include: {
      User: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      Item: true,
    },
  });
  if (!activiteit) {
    throw new Error('Activiteit not found');
  }
  return {
    endDate: activiteit?.endDate,
    itemId: activiteit?.Item.id,
    startDate: activiteit?.endDate,
    userId: activiteit?.User.id,
  };
};

export const create = async ({ itemId, userId, startDate, endDate}: any) => {
  const existingItem = await prisma.item.findUnique({ where: { id: itemId} });
  const existingUser = await prisma.user.findUnique({ where: { id: userId} });

  if (!existingItem) {
    throw new Error('Item not found');
  }

  if (!existingUser) {
    throw new Error('User not found');
  }

  const existingLening = await prisma.ontlening.findMany({
    where: {
      itemId: itemId,
      userId: userId,
    },
  });

  if (existingLening.length > 0) {
    throw new Error('Lening already exists');
  }

  const ontlening = await prisma.ontlening.create({
    data: {
      User: {
        connect: {
          id: userId,
        },
      },
      Item: {
        connect: {
          id: itemId,
        },
      },
      startDate,
      endDate,
    },
  });

  return ontlening;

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

export const getByUser = async (id: number): Promise<Ontlening[]> => {
  const len = await prisma.ontlening.findMany({
    where: {
      userId: id,
    },
    include: {
      User: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      Item: true,
    },
  });

  return len;
};

export const getByItem = (id: number) => {
  return prisma.ontlening.findMany({
    where: {
      itemId: id,
    },
  });
};
