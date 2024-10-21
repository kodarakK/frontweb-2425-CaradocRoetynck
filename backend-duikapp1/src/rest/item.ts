import Router from '@koa/router';
import * as itemService from '../service/items';
import type { Context } from 'koa';

const getAllItems = async (ctx: Context) => {
  ctx.body = {
    items: itemService.getAll(),
  };
};

const getItemById = async (ctx: Context) => {
    ctx.body = {
        items: itemService.getById(Number(ctx.params.id)),
    }
}

const createItem = async (ctx: Context) => {
    const newItem = itemService.create(
        {
            ...ctx.request.body,
            id: Number(ctx.request.body.id),
            liter: Number(ctx.request.body.liter),
            isNitrox: Boolean(ctx.request.body.isNitrox),
            isJeugd: Boolean(ctx.request.body.isJeugd),
            isOctopus: Boolean(ctx.request.body.isOctopus),
        },
    );
    ctx.body = newItem;
}

const updateItem = async (ctx: Context) => {
    ctx.body = itemService.updateById(
        Number(ctx.params.id),
        {
            ...ctx.request.body,
            id: Number(ctx.params.id),
            liter: Number(ctx.request.body.liter),
            isNitrox: Boolean(ctx.request.body.isNitrox),
            isJeugd: Boolean(ctx.request.body.isJeugd),
            isOctopus: Boolean(ctx.request.body.isOctopus),
        },
    );
};


export default (parent: Router) => {
    const router = new Router({prefix: '/items'});

    router.get('/', getAllItems);
    router.get('/:id', getItemById);
    router.post('/', createItem);
    router.put('/:id', updateItem);

    parent.use(router.routes()).use(router.allowedMethods());
}
