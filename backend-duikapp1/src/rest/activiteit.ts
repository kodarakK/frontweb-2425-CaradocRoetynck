import Router from '@koa/router';
import type { Context } from 'koa';
import * as activiteitService from '../service/activiteiten';

const getAllActiviteiten = async (ctx: Context) => {
  ctx.body = {
    items: await activiteitService.getAll(),
  };
  await console.log(ctx.body);
};

const getActiviteitById = async (ctx: Context) => {
  ctx.body = {
    items: await activiteitService.getById(Number(ctx.params.id)),
  };
};

export default (parent: Router) => {
  const router = new Router({ prefix: '/activiteiten' });

  router.get('/', getAllActiviteiten);
  router.get('/:id', getActiviteitById);

  parent.use(router.routes()).use(router.allowedMethods());
};
