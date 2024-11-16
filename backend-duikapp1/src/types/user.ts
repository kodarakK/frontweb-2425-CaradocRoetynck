import type { Entity, ListResponse } from './common';

export interface User extends Entity {
  // id: number ;
  // firstName: string ;
  // lastName: string ;
  // email: string ;
}

export interface UserCreateInput {
  firstName: string ;
  lastName: string ;
  email: string ;
}

export interface UserUpdateInput extends UserCreateInput { }

export interface UpdateUserRequest extends UserCreateInput { }
export interface CreateUserRequest extends UserUpdateInput { }

export interface GetAllUsersResponse extends ListResponse<User> { }
export interface GetUserByIdResponse extends User {
  items: User;
  // {
  // email: string;
  // id: number;
  // firstName: string;
  // lastName: string; 
  // user: User;
  // };
};

export interface CreateUserResponse extends GetUserByIdResponse {
  items :{

    // email: string;
    // // id: number;
    // firstName: string;
    // lastName: string; 
    createdAt: Date;
    updatedAt: Date;
  }
};
export interface UpdateUserResponse extends GetUserByIdResponse { }