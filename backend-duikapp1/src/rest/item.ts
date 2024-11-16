import Router from '@koa/router';
import * as itemService from '../service/items';
import type { Context } from 'koa';
import type { DuikAppContext, DuikAppState, KoaRouter } from '../types/koa';

const getAllItems = async (ctx: Context) => {
  ctx.body = {
    items: await itemService.getAll(),
  };
};

const getItemById = async (ctx: Context) => {
  ctx.body = {
    items: await itemService.getById(Number(ctx.params.id)),
  };
};

const createItem = async (ctx: Context) => {
  const newItem = await itemService.create(
    {
      ...ctx.request.body,
      id: Number(ctx.request.body.id),
      liter: Number(ctx.request.body.liter),
      druk: Number(ctx.request.body.druk),
      isNitrox: Boolean(ctx.request.body.isNitrox),
      isJeugd: Boolean(ctx.request.body.isJeugd),
      isOctopus: Boolean(ctx.request.body.isOctopus),
    },
  );
  ctx.body = newItem;
};

const updateItem = async (ctx: Context) => {
  ctx.body = await itemService.updateById(
    Number(ctx.params.id),
    {
      ... ctx.request.body, 
      id: Number(ctx.params.id),
      liter: Number(ctx.request.body.liter),
      isNitrox: Boolean(ctx.request.body.isNitrox),
      isJeugd: Boolean(ctx.request.body.isJeugd),
      isOctopus: Boolean(ctx.request.body.isOctopus),
    },
  );
};

const deleteItem = async (ctx: Context) => {
  ctx.body = await itemService.deleteById(ctx.params.id);
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({ prefix: '/items' });

  router.get('/', getAllItems);
  router.get('/:id', getItemById);
  router.post('/', createItem);
  router.put('/:id', updateItem);
  router.delete('/:id', deleteItem);

  parent.use(router.routes()).use(router.allowedMethods());
};
