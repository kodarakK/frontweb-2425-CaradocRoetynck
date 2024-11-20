import Router from "@koa/router";
import * as userService from "../service/users";

import type { DuikAppContext, DuikAppState } from "../types/koa";
import type { KoaContext, KoaRouter } from "../types/koa";
import type {
  CreateUserRequest,
  CreateUserResponse,
  GetAllUsersResponse,
  GetUserByIdResponse,
  LoginResponse,
  PublicUser,
  UpdateUserRequest,
  UpdateUserResponse,
} from "../types/user";
import type { IdParams } from "../types/common";
import Joi from "joi";
import validate from "../core/validation.js";

const getAllUsers = async (ctx: KoaContext<GetAllUsersResponse>) => {
  ctx.body = {
    items: await userService.getAll(),
  };
};

getAllUsers.validationScheme = null;

const getUserById = async (ctx: KoaContext<GetUserByIdResponse, IdParams>) => {
  ctx.body = await userService.getById(Number(ctx.params.id));
};

getUserById.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

const createUser = async (
  ctx: KoaContext<LoginResponse, void, CreateUserRequest>,
) => {
  const token = await userService.register(ctx.request.body);

  ctx.body = { token };
};

createUser.validationScheme = {
  body: {
    firstName: Joi.string(),
    lastName: Joi.string(),
    email: Joi.string().email(),
    password: Joi.string().min(8).max(128),
  },
};

const updateUser = async (
  ctx: KoaContext<UpdateUserResponse, IdParams, UpdateUserRequest>,
) => {
  const { email, password } = ctx.request.body;
  const user = await userService.updateById(
    Number(ctx.params.id),
    ctx.request.body,
  );
  ctx.body = user;
};

updateUser.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
  body: {
    firstName: Joi.string(),
    lastName: Joi.string(),
    email: Joi.string().email(),
  },
};

const deleteUser = async (ctx: KoaContext<void, IdParams>) => {
  await userService.deleteById(Number(ctx.params.id));
};

deleteUser.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({ prefix: "/users" });

  router.get("/", validate(getAllUsers.validationScheme), getAllUsers);
  router.get("/:id", validate(getUserById.validationScheme), getUserById);
  router.post("/", validate(createUser.validationScheme), createUser);
  router.put("/:id", validate(updateUser.validationScheme), updateUser);
  router.delete("/:id", validate(deleteUser.validationScheme), deleteUser);

  parent.use(router.routes()).use(router.allowedMethods());
};
