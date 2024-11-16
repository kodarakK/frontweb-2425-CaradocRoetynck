import Router from '@koa/router';
import * as inschrijvingService from '../service/inschrijvingen';
import type { Context } from 'koa';
import type { DuikAppContext, DuikAppState, KoaContext, KoaRouter } from '../types/koa';
import type { CreateInschrijvingRequest, CreateInschrijvingResponse, GetAllInschrijvingResponse, GetInschrijvingByIdResponse, UpdateInschrijvingResponse } from '../types/inschrijving';
import type { IdParams } from '../types/common';
import activiteit from './activiteit';

const getAllInschrijvingen = async (ctx: KoaContext<GetAllInschrijvingResponse>) => {
  ctx.body = {
    items: await inschrijvingService.getAll(),
  };
};

const getInsById = async (ctx: KoaContext<GetInschrijvingByIdResponse, IdParams>) => {
  ctx.body = await inschrijvingService.getById(Number(ctx.params.id));
};

const createInschrijving = async (ctx: KoaContext<CreateInschrijvingResponse, void, CreateInschrijvingRequest>) => {
  const newItem = await inschrijvingService.create(
    {
      ...ctx.request.body,
      user: Number(ctx.request.body.userId),
      activiteit: Number(ctx.request.body.activiteitId),
      datum: new Date(ctx.request.body.datum),
    },
  );
  ctx.body = newItem;
};

const updateInschrijving = async (ctx: KoaContext<UpdateInschrijvingResponse, IdParams, CreateInschrijvingRequest>) => {
  ctx.body = {
    items: await inschrijvingService.updateById(
      Number(ctx.params.id),
      {
        ...ctx.request.body,
        user: Number(ctx.request.body.userId),
        activiteit: Number(ctx.request.body.activiteitId),
        datum: new Date(ctx.request.body.datum),
      },
    ),
  };
};

const deleteInschrijving = async (ctx: KoaContext<void, IdParams>) => {
  await inschrijvingService.deleteById(Number(ctx.params.id)); 
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({prefix: '/inschrijvingen'});

  router.get('/', getAllInschrijvingen);
  router.get('/:id', getInsById);
  router.post('/', createInschrijving);
  router.put('/:id', updateInschrijving);
  router.delete('/:id', deleteInschrijving);

  parent.use(router.routes()).use(router.allowedMethods());
};
