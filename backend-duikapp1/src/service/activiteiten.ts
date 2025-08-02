import { sendEmail } from "../core/mailer";
import { prisma } from "../data";
import type {
  Activiteit,
  ActiviteitCreateInput,
  ActiviteitUpdateInput,
} from "../types/activiteit";
import type {
  Inschrijving,
  InschrijvingCreateInput,
  InschrijvingUpdateInput,
} from "../types/inschrijving";
import handleDBError from "./_handleDBErrors";
import Role from "../core/roles";
import ServiceError from "../core/serviceError";

export const getAll = async (): Promise<Activiteit[]> => {
  return await prisma.activiteit.findMany();
};

export const getById = async (id: number) => {
  return await prisma.activiteit.findUnique({
    where: {
      id: id,
    },
  });
};

export const create = async ({
  naam,
  type,
  beschrijving,
  datum,
  plaats,
  aantalPlaatsen,
  isJeugd,
}: any): Promise<ActiviteitCreateInput> => {
  const act = await prisma.activiteit.create({
    data: {
      type: type,
      naam: naam,
      beschrijving: beschrijving,
      datum: datum,
      plaats: plaats,
      aantalPlaatsen: aantalPlaatsen,
      isJeugd: isJeugd,
    },
  });

  await sendEmail();
  return act;
};

export const updateById = (
  id: number,
  { naam, beschrijving, datum, plaats, aantalPlaatsen, isJeugd }: any,
): Promise<ActiviteitUpdateInput> => {
  return prisma.activiteit.update({
    where: {
      id,
    },
    data: {
      naam: naam,
      beschrijving: beschrijving,
      datum: datum,
      plaats: plaats,
      aantalPlaatsen: Number(aantalPlaatsen),
      isJeugd: isJeugd,
    },
  });
};

export const deleteById = async (id: number) => {
  await prisma.inschrijving.deleteMany({where: {activiteitId: id}}); 
  await prisma.activiteit.delete({
    where: {
      id,
    },
  });
};

export const getAllInschrijvingen = async (userId: number, roles: string[]): Promise<Inschrijving[]> => {
  const items = await prisma.inschrijving.findMany({
    where: roles.includes(Role.ADMIN)? {} : {userId: userId},
    include: {
      User: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
        },
      },
      Activiteit: true,
    },
  });
  return items;
};

export const getInschrijvingById = async (id: number, userId: number, roles: string[]): Promise<Inschrijving> => {
  const extraFilter = roles.includes(Role.ADMIN)? {} : {userId: userId};
  const inschrijving = await prisma.inschrijving.findUnique(
    {
      where: {
        id: id,
        ...extraFilter,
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
        Activiteit: true,
      },
    });

  if (!inschrijving)
    throw ServiceError.notFound('No inschrijving with this id exists');
  return inschrijving;
};

export const getInschijvingByUser = async (userId: number): Promise<Inschrijving[]> => {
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

export const createInschrijving = async ({ activiteitId, userId, datum }: any): Promise<InschrijvingCreateInput> => {
  try {
    const existingInschrijving = await prisma.inschrijving.findMany({
      where: {
        userId: userId,
        activiteitId: activiteitId,
      },
    });

    if (existingInschrijving.length > 0) 
      throw new Error('Al ingeschreven voor deze activiteit.');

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

export const updateInschrijvingById =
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

export const deleteInschrijvingById = async (id: number, userId: number): Promise<void> => {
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