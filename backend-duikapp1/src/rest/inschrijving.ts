import Router from '@koa/router';
import handleDBError from '../service/_handleDBErrors.js';
import * as inschrijvingService from '../service/inschrijvingen.js';
import type { DuikAppContext, DuikAppState, KoaContext, KoaRouter } from '../types/koa.js';
import type {
  CreateInschrijvingRequest,
  CreateInschrijvingResponse,
  GetAllInschrijvingResponse,
  GetInschrijvingByIdResponse,
  UpdateInschrijvingResponse,
} from '../types/inschrijving.js';
import type { IdParams } from '../types/common.js';
import Joi from 'joi';
import validate from '../core/validation.js';
import * as activiteitenService from '../service/activiteiten.js';
import type { GetActiviteitByIdResponse } from '../types/activiteit.js';

const getAllInschrijvingen = async (ctx: KoaContext<GetAllInschrijvingResponse>) => {
  ctx.body = {
    items: await inschrijvingService.getAll(),
  };
};

getAllInschrijvingen.validationScheme = null;

const getInsById = async (ctx: KoaContext<GetInschrijvingByIdResponse, IdParams>) => {
  ctx.body = await inschrijvingService.getById(Number(ctx.params.id));
};

getInsById.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

const createInschrijving = async (ctx: KoaContext<CreateInschrijvingResponse, void, CreateInschrijvingRequest>) => {
  const newItem = await inschrijvingService.create(
    {
      ...ctx.request.body,
      userId: Number(ctx.request.body.userId),
      activiteitId: Number(ctx.request.body.activiteitId),
      datum: new Date(ctx.request.body.datum),
    },
  );

  ctx.body = newItem;
};

createInschrijving.validationScheme = {
  body: {
    activiteitId: Joi.number().integer().positive(),
    userId: Joi.number().integer().positive(),
    datum: Joi.date().less('now'),
  },
};

const updateInschrijving = async (ctx: KoaContext<UpdateInschrijvingResponse, IdParams, CreateInschrijvingRequest>) => {
  ctx.body = await inschrijvingService.updateById(ctx.params.id, ctx.request.body);
};

updateInschrijving.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
  body: {
    activiteitId: Joi.number().integer().positive(),
    userId: Joi.number().integer().positive(),
    datum: Joi.date().less('now'),
  },
};

const deleteInschrijving = async (ctx: KoaContext<void, IdParams>) => {
  // const inschrijving = await inschrijvingService.getById(Number(ctx.params.id));
  // console.log(inschrijving);
  // const activiteit = await activiteitenService.getById(inschrijving.activiteit.id);
  // const nieuweActiviteit = { 
  //   ...activiteit,
  //   aantalPlaatsen: activiteit.aantalPlaatsen + 1,
  // };
  // await activiteitenService.updateById(Number(activiteit.id), { ...nieuweActiviteit });
  await inschrijvingService.deleteById(Number(ctx.params.id));
  ctx.status = 204;
};

// const deleteByIdAndUpdate = async (ctx: KoaContext<void, IdParams>) => {
//   const inschr = await inschrijvingService.getById(Number(ctx.params.id));
//   console.log( await inschr);
//   const act = await activiteitenService.getById(Number(inschr.Activiteit.id));
//   await activiteitenService.updateById(Number(inschr.Activiteit.id), { aantalPlaatsen: act?.aantalPlaatsen + 1});
//   await inschrijvingService.deleteById(Number(ctx.params.id));
// };

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({ prefix: '/inschrijvingen' });

  router.get('/', validate(getAllInschrijvingen.validationScheme), getAllInschrijvingen);
  router.get('/:id', validate(getInsById.validationScheme), getInsById);
  router.post('/', validate(createInschrijving.validationScheme), createInschrijving);
  router.put('/:id', validate(updateInschrijving.validationScheme), updateInschrijving);
  router.delete('/:id', deleteInschrijving);
  // router.delete('/:id/inschrijvingen', deleteByIdAndUpdate);

  parent.use(router.routes()).use(router.allowedMethods());
};
