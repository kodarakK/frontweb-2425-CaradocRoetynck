import { prisma } from '../data';
import type { User } from '../types/user';

export const getAll = async (): Promise<User[]> => {
  return prisma.user.findMany();
};

export const getById = async (id: number): Promise<User> => {
  const user = await prisma.user.findUnique({
    where: {
      id,
    },
  });

  if (!user)
    throw new Error('User not found');

  return user;
};

export const create = async ({ voornaam, achternaam, email }: any) => {
  return await prisma.user.create({
    data: {
      firstName: voornaam,
      lastName: achternaam,
      email,
    },
  });
};

export const updateById = async (id: number, { voornaam, achternaam, email }: any) => {
  return await prisma.user.update({
    where: {
      id,
    },
    data: {
      firstName: voornaam,
      lastName: achternaam,
      email,
    },
  });
};

export const deleteById = async (id: number): Promise<void> => {
  await prisma.user.delete({
    where: {
      id,
    },
  });
};
