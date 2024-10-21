import Router from '@koa/router';
import * as inschrijvingService from '../service/inschrijvingen';
import type { Context } from 'koa';

const getAllInschrijvingen = async (ctx: Context) => {
  ctx.body = {
    items: inschrijvingService.getAll(),
  };
};

const getInsById = async (ctx: Context) => {
    ctx.body = {
        items: inschrijvingService.getById(Number(ctx.params.id)),
    }
}

const createInschrijving = async (ctx: Context) => {
    const newItem = inschrijvingService.create(
        {
            ...ctx.request.body,
            id: Number(ctx.request.body.id),
            idUser: Number(ctx.request.body.idUser),
            idInschrijving: Number(ctx.request.body.idInschrijving),
            inschrijvingsDatum: new Date(ctx.request.body.inschrijvingsDatum),
        },
    );
    ctx.body = newItem;
}

export default (parent: Router) => {
    const router = new Router({prefix: '/inschrijvingen'});

    router.get('/', getAllInschrijvingen);
    router.get('/:id', getInsById);
    router.post('/', createInschrijving);

    parent.use(router.routes()).use(router.allowedMethods());
}
