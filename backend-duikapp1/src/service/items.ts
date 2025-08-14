import ServiceError from "../core/serviceError";
import { prisma } from "../data/index";
import type { Item } from "../types/item";
import type { Ontlening, OntleningDelete } from "../types/ontlening";

const publicUser = {
  select: {
    id: true,
    firstName: true,
    lastName: true,
    email: true,
  },
};

export const getAll = async (): Promise<Item[]> => {
  return await prisma.item.findMany({});
};

export const getById = async (id: number): Promise<Item> => {
  const item = await prisma.item.findUnique({
    where: {
      id: id,
    },
  });

  if (!item) throw ServiceError.notFound("item is not found");

  return item;
};

export const create = async ({
  type,
  maat,
  liter,
  druk,
  isNitrox,
  isJeugd,
  isOctopus,
}: any) => {
  // Validatie: maat mag alleen ingevuld zijn bij type 'jacket'
  if (maat && type.toLowerCase() !== "jacket") {
    throw ServiceError.validationFailed(
      'Maat mag alleen ingevuld zijn bij type "jacket"'
    );
  }
  if (type.toLowerCase() === "jacket" && maat === "")
    throw ServiceError.forbidden("maat moet ingevuld zijn bij jacket");
  if (type.toLowerCase() === "fles" && liter < 0)
    throw ServiceError.forbidden("liter moet ingevuld zijn bij fles");
  if (type.toLowerCase() === "fles" && druk < 0)
    throw ServiceError.forbidden("druk moet ingevuld zijn bij een fles");
  if (type.toLowerCase() === "ontspanner" && druk < 0)
    throw ServiceError.forbidden("druk moet ingevuld zijn bij ontspanner");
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

export const updateById = async (
  id: number,
  { type, maat, liter, druk, isNitrox, isJeugd, isOctopus }: any
) => {
  const item = await prisma.item.findUnique({
    where: {
      id: id,
    },
  });

  if (!item) {
    throw new Error("Item not found");
  }

  // Validatie: maat mag alleen ingevuld zijn bij type 'jacket'
  const effectiveType = type || item.type;
  if (maat != null && maat !== "" && effectiveType !== "jacket") {
    throw ServiceError.validationFailed(
      'Maat mag alleen ingevuld zijn bij type "jacket"'
    );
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
    },
    data: updatedItem,
  });
};

export const deleteById = async (id: number) => {
  await prisma.item.delete({ where: { id: Number(id) } });
};

export const getAllLeningen = async (): Promise<Ontlening[]> => {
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
    throw ServiceError.notFound("No ontlening with this id exists");

  return ontlening;
};

export const getLeningByUser = async (userId: number): Promise<Ontlening[]> => {
  const lening = await prisma.ontlening.findMany({
    where: {
      userId: userId,
    },
    include: {
      User: publicUser,
      Item: true,
    },
  });

  if (!lening) throw ServiceError.notFound("No Inschrijving with this userid");

  return lening;
};

export const createOntlening = async ({
  itemId,
  userId,
  startDate,
  endDate,
}: any): Promise<Ontlening> => {
  const bestaandeUser = await prisma.user.findUnique({
    where: { id: userId },
  });
  const bestaandItem = await prisma.item.findUnique({
    where: { id: itemId },
  });

  if (!bestaandeUser) throw new Error("User not found");
  if (!bestaandItem) throw new Error("Item not found");

  const bestaandeOntleningen = await prisma.ontlening.findMany({
    where: { itemId: itemId, userId: userId },
  });

  if (bestaandeOntleningen.length > 0) throw new Error("Item al ontleent");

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
    include: {
      User: publicUser,
      Item: true,
    },
  });

  return ontlening;
};

export const updateOntleningById = async (
  id: number,
  { userId, itemId, vanDate, totDate }: any
): Promise<Ontlening> => {
  return await prisma.ontlening.update({
    where: {
      id,
    },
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
      startDate: vanDate,
      endDate: totDate,
    },
    include: {
      User: publicUser,
      Item: true,
    },
  });
};

export const deleteOntleningById = async (
  id: number
): Promise<OntleningDelete> => {
  return prisma.ontlening.delete({
    where: {
      id,
    },
  });
};
