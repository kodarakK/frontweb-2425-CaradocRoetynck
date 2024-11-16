import Router from '@koa/router';
import * as leningService from '../service/leningen';
import type { Context } from 'koa';
import { prisma } from '../data';
import type { DuikAppContext, DuikAppState, KoaRouter } from '../types/koa';

const getAllLeningen = async (ctx: Context) => {
  ctx.body = {
    items: await leningService.getAll(),
  };
};

const getLeningById = async (ctx: Context) => {
  ctx.body = {
    items: await leningService.getById(Number(ctx.params.id)),
  };
};

const createLening = async (ctx: Context) => {
  const newLening = await leningService.create(
    {
      ...ctx.request.body,
      id: Number(ctx.request.body.id),
      idItem: Number(ctx.request.body.idItem),
      idUser: Number(ctx.request.body.idUser),
      vanDate: new Date(ctx.request.body.vanDate),
      totDate: new Date(ctx.request.body.totDate),
    });
  ctx.body = newLening;
};

const deleteById = async (ctx: Context) => {
  await prisma.ontlening.delete({where: {id: Number(ctx.params.id)}});
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({prefix: '/leningen'});

  router.get('/', getAllLeningen);
  router.get('/:id', getLeningById);
  router.post('/', createLening);
  router.delete('/:id', deleteById);

  parent.use(router.routes()).use(router.allowedMethods());
};
