import ServiceError from '../core/serviceError';
import { prisma } from '../data/index';
import type { Item } from '../types/item';
import type { Ontlening } from '../types/ontlening';

const publicUser = {
  select: {
    id: true,
    firstName: true,
    lastName: true,
    email: true,
  },
};

export const getAll = async (): Promise<Item[]> => {
  return await prisma.item.findMany();
};

export const getById = async (id: number): Promise<Item>=> {
  const item = await prisma.item.findUnique(
    {
      where: {
        id: id,
      },
    },
  );

  if (!item)
    throw ServiceError.notFound("item is not found");

  return item;
};

export const create = async ({ type, maat, liter, druk, isNitrox, isJeugd, isOctopus }: any) => {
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

export const getAllLeningen = async () : Promise<Ontlening[]> => {
  return await prisma.ontlening.findMany({
    include: {
      User: publicUser,
      Item: true,
    },    
  });
};

export const getLeningenById = async (id: number): Promise<Ontlening> => {
  const ontlening = await prisma.ontlening.findUnique({
    where: {
      id: id,
    },
    include: {
      User: publicUser,
      Item: true,
    },
  });

  if (!ontlening)
    throw ServiceError.notFound('No ontlening with this id exists');
  
  return ontlening;
};