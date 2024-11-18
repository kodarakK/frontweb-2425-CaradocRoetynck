import ServiceError from '../core/serviceError.js';
import { prisma } from '../data';
import type { InschrijvingCreateInput, InschrijvingUpdateInput } from '../types/inschrijving.js';
import handleDBError from './_handleDBErrors.js';

export const getAll = async () => {
  return await prisma.inschrijving.findMany({
    include: {
      User: true,
      Activiteit: true,
    },
  });
};

export const getById = async (id: number) => {
  const inschrijving = await prisma.inschrijving.findUnique(
    {
      where: {
        id: id,
      },
    });

  if (!inschrijving)
    throw ServiceError.notFound('No inschrijving with this id exists');
};

export const create = async ({ activiteitId, userId, datum }: any): Promise<InschrijvingCreateInput> => {
  try {
    return await prisma.inschrijving.create({
      data: {
        datum: datum,
        User: {
          connect: {
            id: Number(userId),
          },
        },
        Activiteit: {
          connect: {
            id: Number(activiteitId),
          },
        },
      },
    });
  } catch (error) {
    throw handleDBError(error);
  }
};

export const updateById =
  async (id: number, { activiteit, user, inschrijvingsDatum }: any): Promise<InschrijvingUpdateInput> => {
    try {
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
    } catch (error) {
      throw handleDBError(error);
    }
  };

export const deleteById = async (id: number): Promise<void> => {
  try {
    await prisma.inschrijving.delete({
      where: {
        id,
      },
    });
  } catch (error) {
    throw handleDBError(error);
  }
};
