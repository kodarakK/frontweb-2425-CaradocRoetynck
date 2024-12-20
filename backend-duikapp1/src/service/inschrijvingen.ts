import type { Inschrijving } from '@prisma/client';
import ServiceError from '../core/serviceError';
import { prisma } from '../data';
import type { InschrijvingCreateInput, InschrijvingUpdateInput } from '../types/inschrijving';
import handleDBError from './_handleDBErrors';
import Role from '../core/roles';

export const getAll = async (userId: number, roles: string[]): Promise<Inschrijving[]> => {
  return await prisma.inschrijving.findMany({
    where: roles.includes(Role.ADMIN)? {} : {userId: userId},
    include: {
      User: true,
      Activiteit: true,
    },
  });
};

export const getById = async (id: number, userId: number, roles: string[]): Promise<Inschrijving> => {
  const extraFilter = roles.includes(Role.ADMIN)? {} : {userId: userId};
  const inschrijving = await prisma.inschrijving.findUnique(
    {
      where: {
        id: id,
        ...extraFilter,
      },
    });

  if (!inschrijving)
    throw ServiceError.notFound('No inschrijving with this id exists');
  return inschrijving;
};

export const getByUser = async (userId: number): Promise<Inschrijving[]> => {
  const insch = await prisma.inschrijving.findMany({
    where: {
      userId: userId,
    },
    include: {
      User: true,
      Activiteit: true,
    },
  });

  if (!insch)
    throw ServiceError.notFound("No Inschrijving with this userid");

  // console.log(insch);

  return insch;
};

export const create = async ({ activiteitId, userId, datum }: any): Promise<InschrijvingCreateInput> => {
  try {
    const existingInschrijving = await prisma.inschrijving.findMany({
      where: {
        userId: userId,
        activiteitId: activiteitId,
      },
    });

    if (existingInschrijving.length > 0) 
      throw new Error('Already inschrijving for this activiteit');

    const insch = await prisma.inschrijving.create({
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

    await prisma.activiteit.update({
      where: {
        id: activiteitId,
      },
      data: {
        aantalPlaatsen: {
          decrement: 1,
        },
      },
    });

    return insch;
  } catch (error) {
    throw handleDBError(error);
  }
};

export const updateById =
  async (id: number, { activiteit, user, inschrijvingsDatum, userId}: any): Promise<InschrijvingUpdateInput> => {
    try {
      return await prisma.inschrijving.update({
        where: {
          id,
          userId: userId,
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

export const deleteById = async (id: number, userId: number): Promise<void> => {
  try {
    await prisma.inschrijving.delete({
      where: {
        id,
        userId: userId,
      },
    });
  } catch (error) {
    throw handleDBError(error);
  }
};
