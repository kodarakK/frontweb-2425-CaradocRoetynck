import Router from '@koa/router';
import * as itemService from '../service/items';
import type { DuikAppContext, DuikAppState, KoaContext, KoaRouter } from '../types/koa';
import type { 
  CreateItemRequest, 
  CreateItemResponse, 
  GetAllItemsResponse, 
  GetItemByIdResponse, 
  Item, 
  UpdateItemRequest, 
  UpdateItemResponse, 
} from '../types/item';
import type { IdParams } from '../types/common';

const getAllItems = async (ctx: KoaContext<GetAllItemsResponse>) => {
  ctx.body = {
    items: await itemService.getAll(),
  };
};

const getItemById = async (ctx: KoaContext<GetItemByIdResponse, IdParams>) => {
  const item =  await itemService.getById(Number(ctx.params.id));
  ctx.body = {
    items: item,
  };
};

const createItem = async (
  ctx: KoaContext<CreateItemResponse, void, CreateItemRequest>, 
) => {
  const newItem: Item = await itemService.create(
    {
      ...ctx.request.body,
      type: ctx.request.body.type,
      liter: Number(ctx.request.body.liter),
      druk: Number(ctx.request.body.druk),
      isNitrox: Boolean(ctx.request.body.isNitrox),
      isJeugd: Boolean(ctx.request.body.isJeugd),
      isOctopus: Boolean(ctx.request.body.isOctopus),
    },
  );
  ctx.body = {
    items: {
      ...newItem,
    },
  };
};

const updateItem = async (
  ctx: KoaContext<UpdateItemResponse, IdParams, UpdateItemRequest>, 
) => {
  const item = await itemService.updateById(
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
  ctx.body = {
    items: item,
  };
};

const deleteItem = async (
  ctx: KoaContext<void, IdParams>, 
) => {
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
