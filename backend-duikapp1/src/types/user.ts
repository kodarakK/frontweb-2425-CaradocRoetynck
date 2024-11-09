import type { Entity, ListResponse } from './common';

export interface User extends Entity {
  firstName: string | null;
  lastName: string | null;
  email: string | null;
}

export interface UserCreateInput {
  firstName: string | null;
  lastName: string | null;
  email: string | null;
}

export interface UserUpdateInput extends UserCreateInput { }

export interface UpdateUserRequest extends UserCreateInput { }
export interface CreateUserRequest extends UserUpdateInput { }

export interface GetAllUsersResponse extends ListResponse<User> { }
export interface GetUserByIdResponse extends User { }
export interface CreateUserResponse extends GetUserByIdResponse { }
export interface UpdateUserResponse extends GetUserByIdResponse { }