import type { Next } from 'koa';
import type { KoaContext } from '../types/koa';
import * as userService from '../service/users';
import config from 'config';
import Role from '../core/roles';

export const requireAuthentication = async (ctx: KoaContext, next: Next) => {
  // const { authorization } = ctx.headers;

  ctx.state.session = { userId: 1, roles: [Role.ADMIN]};
  // await userService.checkAndParseSession(authorization);

  return next();
};

export const makeRequireRole =
  (role: string) => async (ctx: KoaContext, next: Next) => {
    const { roles = [] } = ctx.state.session;

    userService.checkRole(role, roles);

    return next();
  };

const AUTH_MAX_DELAY = config.get<number>('auth.maxDelay');

export const authDelay = async (_: KoaContext, next: Next) => {
  await new Promise((resolve) => {
    const delay = Math.round(Math.random() * AUTH_MAX_DELAY);
    setTimeout(resolve, delay);
  });
  return next();
};