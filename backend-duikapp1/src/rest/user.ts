import Router from "@koa/router";
import * as userService from "../service/users";
import * as inschrijvingService from "../service/inschrijvingen";

import type { DuikAppContext, DuikAppState } from "../types/koa";
import type { KoaContext, KoaRouter } from "../types/koa";
import type {
  CreateUserRequest,
  // CreateUserResponse,
  GetAllUsersResponse,
  GetUserByIdResponse,
  GetUserRequest,
  LoginResponse,
  // PublicUser,
  UpdateUserRequest,
  UpdateUserResponse,
} from "../types/user";
import type { IdParams } from "../types/common";
import Joi from "joi";
import validate from "../core/validation";
import { requireAuthentication, makeRequireRole } from "../core/auth";
import Role from "../core/roles";
import type { Next } from "koa";
import type { GetAllInschrijvingResponse } from "../types/inschrijving";

export const checkUserId = async (ctx: KoaContext<unknown, GetUserRequest>, next: Next) => {
  const { userId, roles } = ctx.state.session;
  const { id } = ctx.params;

  if (id != 'me' && id != userId && !roles.includes(Role.ADMIN)) {
    return ctx.throw(403, 'You are not allowed to bniew this information', {code: "FORBIDDEN"});
  }

  return next();
};

const getAllUsers = async (ctx: KoaContext<GetAllUsersResponse>) => {
  ctx.body = {
    items: await userService.getAll(),
  };
};

getAllUsers.validationScheme = null;

const getUserById = async (ctx: KoaContext<GetUserByIdResponse, GetUserRequest>) => {
  const user = await userService.getById(ctx.params.id === "me" ? ctx.state.session.userId : Number(ctx.params.id));
  console.log(ctx.state);
  ctx.status = 200;
  ctx.body = user;
};

getUserById.validationScheme = {
  params: {
    id: Joi.alternatives().try(Joi.number().integer().positive(), Joi.string().valid("me")),
  },
};

const getInschrijvingByUserId = async (
  ctx: KoaContext<GetAllInschrijvingResponse>,
) => {
  ctx.body = {
    items: await inschrijvingService.getByUser(ctx.state.session.userId),
  };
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

  const requireRoleAdmin = makeRequireRole(Role.ADMIN);

  router.get("/", requireAuthentication, requireRoleAdmin, validate(getAllUsers.validationScheme), getAllUsers);
  router.get("/:id", requireAuthentication, checkUserId, validate(getUserById.validationScheme), getUserById);
  router.post("/", validate(createUser.validationScheme), createUser);
  router.put("/:id", requireAuthentication, checkUserId, validate(updateUser.validationScheme), updateUser);
  router.delete("/:id", requireAuthentication, checkUserId, validate(deleteUser.validationScheme), deleteUser);
  router.get("/:id/inschrijvingen", requireAuthentication, checkUserId, getInschrijvingByUserId);

  parent.use(router.routes()).use(router.allowedMethods());
};
