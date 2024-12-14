import Router from '@koa/router';
import * as leningService from '../service/leningen';
import { prisma } from '../data';
import type { DuikAppContext, DuikAppState, KoaContext, KoaRouter } from '../types/koa';
import type {
  CreateOntleningRequest,
  CreateOntleningResponse,
  GetOntleningByIdResponse,
  // GetAllOntleningenResponse, 
} from '../types/ontlening';
import type { IdParams } from '../types/common';
import type { Context } from 'koa';
import { makeRequireRole, requireAuthentication } from '../core/auth';
import roles from '../core/roles';
import { checkUserId } from './user';

const getAllLeningen = async (ctx: Context,
  // KoaContext<GetAllOntleningenResponse>
) => {
  ctx.body = {
    items: await leningService.getAll(),
  };
};

const getLeningById = async (
  ctx:
  // Context,
  KoaContext<GetOntleningByIdResponse, IdParams>,
) => {
  ctx.body = {
    items: await leningService.getById(Number(ctx.params.id)),
  };
};

const createLening = async (
  ctx:
  // Context
  KoaContext<CreateOntleningResponse, void, CreateOntleningRequest>,
) => {
  const newLening = await leningService.create(
    {
      ...ctx.request.body,
      // id: Number(ctx.request.body.),
      itemId: Number(ctx.request.body.itemId),
      userId: Number(ctx.request.body.userId),
      startDate: new Date(ctx.request.body.startDate),
      endDate: new Date(ctx.request.body.endDate),

    });
  ctx.body = {
    items: newLening,
  };
};

const updateLening = async (ctx: KoaContext<CreateOntleningResponse, IdParams, CreateOntleningRequest>) => {
  ctx.body = {
    items: await leningService.updateById(
      Number(ctx.params.id),
      {
        ...ctx.request.body,
        itemId: Number(ctx.request.body.itemId),
        userId: Number(ctx.request.body.userId),
        startDate: new Date(ctx.request.body.startDate),
        endDate: new Date(ctx.request.body.endDate),
      },
    ),
  };
};

const deleteById = async (ctx: KoaContext<void, IdParams>) => {
  await prisma.ontlening.delete({ where: { id: Number(ctx.params.id) } });
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({ prefix: '/leningen' });

  const requireRoleAdmin = makeRequireRole(roles.ADMIN);

  router.get('/',
    requireAuthentication,
    requireRoleAdmin,
    getAllLeningen,
  );
  router.get('/:id', 
    requireAuthentication,
    checkUserId,
    getLeningById,
  );
  router.post('/', 
    requireAuthentication,
    createLening,
  );
  router.put('/:id',
    requireAuthentication,
    checkUserId,
    updateLening,
  );
  router.delete('/:id', 
    requireAuthentication,
    checkUserId,
    deleteById,
  );

  parent.use(router.routes()).use(router.allowedMethods());
};
