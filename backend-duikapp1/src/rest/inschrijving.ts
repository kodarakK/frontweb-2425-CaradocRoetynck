import Router from '@koa/router';
import * as inschrijvingService from '../service/inschrijvingen';
import type { DuikAppContext, DuikAppState, KoaContext, KoaRouter } from '../types/koa';
import type {
  CreateInschrijvingRequest,
  CreateInschrijvingResponse,
  GetAllInschrijvingResponse,
  GetInschrijvingByIdResponse,
  UpdateInschrijvingResponse,
} from '../types/inschrijving';
import type { IdParams } from '../types/common';
import Joi from 'joi';
import validate from '../core/validation';
import { makeRequireRole, requireAuthentication } from '../core/auth';
import roles from '../core/roles';
import { checkUserId } from './user';

const getAllInschrijvingen = async (ctx: KoaContext<GetAllInschrijvingResponse>) => {
  ctx.body = {
    items: await inschrijvingService.getAll(ctx.state.session.userId, ctx.state.session.roles),
  };
};

getAllInschrijvingen.validationScheme = null;

const getInschrijvingByUserId = async (ctx:
KoaContext<GetAllInschrijvingResponse>,
) => {
  ctx.body = {
    items: await inschrijvingService.getByUser(ctx.state.session.userId),
  };
};

getInschrijvingByUserId.validationScheme = null;

const getInsById = async (ctx: KoaContext<GetInschrijvingByIdResponse, IdParams>) => {
  ctx.body = await inschrijvingService.getById(
    Number(ctx.params.id), 
    ctx.state.session.userId, 
    ctx.state.session.roles,
  );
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
      userId: ctx.state.session.userId,
      activiteitId: Number(ctx.request.body.activiteitId),
      datum: new Date(ctx.request.body.datum),
    },
  );

  ctx.body = newItem;
};

createInschrijving.validationScheme = {
  body: {
    activiteitId: Joi.number().integer().positive(),
    datum: Joi.date().less('now'),
  },
};

const updateInschrijving = async (ctx: KoaContext<UpdateInschrijvingResponse, IdParams, CreateInschrijvingRequest>) => {
  ctx.body = await inschrijvingService.updateById(
    ctx.params.id, 
    { ...ctx.request.body, userId: ctx.state.session.userId},
  );
};

updateInschrijving.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
  body: {
    activiteitId: Joi.number().integer().positive(),
    datum: Joi.date().less('now'),
  },
};

const deleteInschrijving = async (ctx: KoaContext<void, IdParams>) => {
  await inschrijvingService.deleteById(Number(ctx.params.id), ctx.state.session.userId);
  ctx.status = 204;
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({ prefix: '/inschrijvingen' });

  const requireRoleAdmin = makeRequireRole(roles.ADMIN);

  router.get('/', 
    requireAuthentication, 
    requireRoleAdmin, 
    validate(getAllInschrijvingen.validationScheme), 
    getAllInschrijvingen,
  );

  router.get('/user/:id',
    requireAuthentication,
    checkUserId,
    validate(getInschrijvingByUserId.validationScheme),
    getInschrijvingByUserId,
  );

  router.get('/:id', 
    requireAuthentication,
    checkUserId,
    validate(getInsById.validationScheme), 
    getInsById,
  );
  router.post('/', validate(createInschrijving.validationScheme), createInschrijving);

  router.put('/:id', 
    requireAuthentication,
    checkUserId,
    validate(updateInschrijving.validationScheme),
    updateInschrijving,
  );

  router.delete('/:id', 
    requireAuthentication,
    checkUserId,
    deleteInschrijving,
  );

  parent.use(router.routes()).use(router.allowedMethods());
};
