/* eslint-disable @stylistic/comma-dangle */
import { generateJWT, verifyJWT } from "../core/jwt";
import { getLogger } from "../core/logging";
import { hashPassword, verifyPassword } from "../core/password";
import roles from "../core/roles";
import ServiceError from "../core/serviceError";
import { prisma } from "../data";
import type { SessionInfo } from "../types/auth";
import type { PublicUser, User } from "../types/user";
import handleDBError from "./_handleDBErrors";
import jwt from "jsonwebtoken";

export const checkAndParseSession = async (
  authHeader?: string
): Promise<SessionInfo> => {
  // console.log("starting parsing");
  if (!authHeader) {
    throw ServiceError.unauthorized("You need to be signed in");
  }

  if (!authHeader.startsWith("Bearer ")) {
    throw ServiceError.unauthorized("Invalid authentication token");
  }

  const authToken = authHeader.substring(7);

  try {
    const { roles, sub } = await verifyJWT(authToken);

    // console.log(roles, sub);
    return {
      userId: Number(sub),
      roles,
    };
  } catch (error: any) {
    getLogger().error(error.message, { error });

    if (error instanceof jwt.TokenExpiredError) {
      throw ServiceError.unauthorized("Log op nieuw in.");
    } else if (error instanceof jwt.JsonWebTokenError) {
      throw ServiceError.unauthorized(
        `Invalid authentication token: ${error.message}`
      );
    } else {
      throw ServiceError.unauthorized(error.message);
    }
  }
};

export const checkRole = (role: string, roles: string[]): void => {
  const hasPermission = roles.includes(role);

  if (!hasPermission) {
    throw ServiceError.forbidden(
      "You are not allowed to view this part of the application"
    );
  }
};

const makeExposedUser = ({
  id,
  firstName,
  lastName,
  email,
  roles = [],
}: User): PublicUser => ({
  id,
  firstName,
  lastName,
  email,
  roles,
});

export const getAll = async (): Promise<PublicUser[]> => {
  const users = await prisma.user.findMany();
  return users.map((user) => makeExposedUser(user));
};

export const getById = async (id: number): Promise<PublicUser> => {
  const user = await prisma.user.findUnique({
    where: {
      id,
    },
  });

  if (!user) throw ServiceError.notFound("User not found");

  return makeExposedUser(user);
};

export const register = async ({
  firstName,
  lastName,
  email,
  password,
}: any): Promise<string> => {
  try {
    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        email,
        passwordHash: passwordHash,
        roles: [roles.USER],
      },
    });

    return await generateJWT(user);
  } catch (error) {
    throw handleDBError(error);
  }
};

export const updateById = async (
  id: number,
  { firstName, lastName, email }: any
): Promise<PublicUser> => {
  try {
    const user = await prisma.user.update({
      where: {
        id,
      },
      data: {
        firstName,
        lastName,
        email,
      },
    });

    return makeExposedUser(user);
  } catch (error) {
    throw handleDBError(error);
  }
};

export const deleteById = async (id: number): Promise<void> => {
  try {
    await prisma.user.delete({
      where: {
        id,
      },
    });
  } catch (error) {
    handleDBError(error);
  }
};

export const login = async (
  email: string,
  password: string
): Promise<string> => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user)
    throw ServiceError.unauthorized(
      "the given email and password do not match"
    );
  const passwordValid = await verifyPassword(password, user.passwordHash);
  if (!passwordValid)
    throw ServiceError.unauthorized(
      "the given email and password do not match"
    );
  return await generateJWT(user);
};

export const getAllEmails = async () /*: Promise<string[]>*/ => {
  const users = await prisma.user.findMany();
  // console.log(users.map((user) => user.email));
  return users.map((user) => user.email);
};
