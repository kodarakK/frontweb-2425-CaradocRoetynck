import Router from '@koa/router';
import * as userService from '../service/users';
import type { Context } from 'koa';

const getAllUsers = async (ctx: Context) => {
  ctx.body = {
    items: userService.getAll(),
  };
};

const getUserById = async (ctx: Context) => {
    ctx.body = {
        items: userService.getById(Number(ctx.params.id)),
    }
}

const createUser = async (ctx: Context) => {
    const newUser = userService.create(
    {
      ...ctx.request.body,
      id: Number(ctx.request.body.id),
      name: ctx.request.body.name,
      email: ctx.request.body.email,
      password: ctx.request.body.password,
      role: ctx.request.body.role,
    });
  ctx.body = newUser;
};

export default (parent: Router) => {
    const router = new Router({prefix: '/users'});

    router.get('/', getAllUsers);
    router.get('/:id', getUserById);
    router.post('/', createUser);

    parent.use(router.routes()).use(router.allowedMethods());
}
