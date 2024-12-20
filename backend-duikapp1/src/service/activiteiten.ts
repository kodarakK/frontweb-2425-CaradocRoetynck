// import { sendEmail } from "../core/mailer";
import { prisma } from "../data";
import type {
  Activiteit,
  ActiviteitCreateInput,
  ActiviteitUpdateInput,
} from "../types/activiteit";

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

  // await sendEmail();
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
