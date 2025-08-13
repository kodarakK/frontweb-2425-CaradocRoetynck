import type { Prisma } from "@prisma/client";
import type { Entity, ListResponse } from "./common";

export interface User extends Entity {
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  roles: Prisma.JsonValue;
}

export interface PublicUser
  extends Pick<User, "id" | "firstName" | "lastName" | "email" | "roles"> {}

export interface UserCreateInput {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface UserUpdateInput
  extends Pick<UserCreateInput, "email" | "firstName" | "lastName"> {}

export interface CreateUserRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface UpdateUserRequest
  extends Pick<UserCreateInput, "firstName" | "lastName" | "email"> {}

export interface GetAllUsersResponse extends ListResponse<PublicUser> {}
export interface GetUserByIdResponse extends PublicUser {}

export interface CreateUserResponse extends GetUserByIdResponse {}
export interface UpdateUserResponse extends GetUserByIdResponse {}

export interface LoginRequest {
  email: string;
  password: string;
}
export interface LoginResponse {
  token: string;
}

export interface GetUserRequest {
  id: number | "me";
}
