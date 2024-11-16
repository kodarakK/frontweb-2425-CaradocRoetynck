import Router from '@koa/router';
import * as userService from '../service/users';
import type { Context } from 'koa';

import type { DuikAppContext, DuikAppState } from '../types/koa';
import type { KoaContext, KoaRouter } from '../types/koa';
import type {
  CreateUserRequest,
  CreateUserResponse,
  GetAllUsersResponse,
  GetUserByIdResponse,
  UpdateUserRequest,
  UpdateUserResponse,
} from '../types/user';
import type { IdParams } from '../types/common';
import { prisma } from '../data';

const getAllUsers = async (ctx: KoaContext<GetAllUsersResponse>) => {
  ctx.body = {
    items: await userService.getAll(),
  };
};

const getUserById = async (ctx: KoaContext<GetUserByIdResponse, IdParams>) => {
  ctx.body = {
    items: await userService.getById(Number(ctx.params.id)),
  };
};

const createUser = async (
  ctx: KoaContext<CreateUserResponse, void, CreateUserRequest>,
) => {
  const newUser = await userService.create(
    {
      ...ctx.request.body,
      firstName: ctx.request.body.firstName,
      lastName: ctx.request.body.lastName,
      email: ctx.request.body.email,
    });
  ctx.body = {items: newUser};
};

const updateUser = async (
  ctx: KoaContext<UpdateUserResponse, IdParams, UpdateUserRequest>,
) => {
  ctx.body = {items: await userService.updateById(
    Number(ctx.params.id),
    {
      ...ctx.request.body,
      id: Number(ctx.params.id),
    },
  )};
};

const deleteUser = async (
  ctx: Context,
) => {
  await prisma.user.delete(ctx.params.id);
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({ prefix: '/users' });

  router.get('/', getAllUsers);
  router.get('/:id', getUserById);
  router.post('/', createUser);
  router.put('/:id', updateUser);
  router.delete('/:id', deleteUser);

  parent.use(router.routes()).use(router.allowedMethods());
};
