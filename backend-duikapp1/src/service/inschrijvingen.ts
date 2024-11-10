import { prisma } from '../data';
import type { InschrijvingCreateInput, InschrijvingUpdateInput } from '../types/inschrijving.js';

export const getAll = async () => {
  return await prisma.inschrijving.findMany({
    include: {
      User: true,
      Activiteit: true,
    },
  });
};

export const getById = async (id: number) => {
  return await prisma.inschrijving.findUnique(
    {
      where: {
        id: id,
      },
    });
};

export const create = async ({ idActiviteit, idUser, inschrijvingsDatum }: any): Promise<InschrijvingCreateInput> => {
  return await prisma.inschrijving.create({
    data: {
      datum: inschrijvingsDatum,
      User: {
        connect: {
          id: idUser,
        },
      },
      Activiteit: {
        connect: {
          id: idActiviteit,
        },
      },
    },
  });
};

export const updateById =
  async (id: number, { activiteit, user, inschrijvingsDatum }: any): Promise<InschrijvingUpdateInput> => {
    return await prisma.inschrijving.update({
      where: {
        id,
      },
      data: {
        datum: inschrijvingsDatum,
        User: {
          connect: {
            id: user,
          },
        },
        Activiteit: {
          connect: {
            id: activiteit,
          },
        },
      },
    });
  };

export const deleteById = async (id: number): Promise<void> => {
  await prisma.inschrijving.delete({
    where: {
      id,
    },
  });
};
