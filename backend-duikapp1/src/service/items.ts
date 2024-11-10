import { prisma } from '../data/index.js';

export const getAll = async () => {
  return await prisma.item.findMany();
};

export const getById = async (id: number) => {
  return await prisma.item.findUnique(
    {
      where: {
        id: id,
      },
    });
};

export const create = async ({ id, type, maat, liter, druk, isNitrox, isJeugd, isOctopus }: any) => {
  const existingItem = await prisma.item.findUnique({ where: { id: id } });

  if (existingItem)
    throw new Error('Item exists');

  const newItem = {
    type,
    maat,
    liter,
    druk,
    isNitrox,
    isJeugd,
    isOctopus,
  };

  await prisma.item.create({ data: newItem });
  return newItem;
};

export const updateById = async (id: number, { type, maat, liter, druk, isNitrox, isJeugd, isOctopus }: any) => {
  const item = await prisma.item.findUnique({
    where: {
      id: id,
    },
  });

  if (!item) {
    throw new Error('Item not found');
  }

  const updatedItem = {
    id: id || item.id,
    type: type || item.type,
    maat: maat || item.maat,
    liter: liter || item.liter,
    druk: druk || item.druk,
    isNitrox: isNitrox || item.isNitrox,
    isJeugd: isJeugd || item.isJeugd,
    isOctopus: isOctopus || item.isOctopus,
  };
  return await prisma.item.update({
    where: {
      id: id,
    }, data: updatedItem,
  });
};

export const deleteById = async (id: number) => {
  // const item = await prisma.item.findUnique({ where: { id: id } });

  // if (!item)
  //   throw new Error('Item not found');

  (await prisma.item.delete({ where: { id: Number(id) } }));
};
