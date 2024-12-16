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

/**
 * @swagger
 * components:
 *   schemas:
 *     Lening:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           format: int32
 *           description: The lening ID
 *         name:
 *           type: string
 *           description: The name of the lening
 *         amount:
 *           type: number
 *           description: The amount of the lening
 *         itemId:
 *           type: integer
 *           format: int32
 *           description: The item ID
 *         userId:
 *           type: integer
 *           format: int32
 *           description: The user ID
 *         startDate:
 *           type: string
 *           format: date-time
 *           description: The start date of the lening
 *         endDate:
 *           type: string
 *           format: date-time
 *           description: The end date of the lening
 *     CreateOntleningRequest:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: The name of the lening
 *         amount:
 *           type: number
 *           description: The amount of the lening
 *         itemId:
 *           type: integer
 *           format: int32
 *           description: The item ID
 *         userId:
 *           type: integer
 *           format: int32
 *           description: The user ID
 *         startDate:
 *           type: string
 *           format: date-time
 *           description: The start date of the lening
 *         endDate:
 *           type: string
 *           format: date-time
 *           description: The end date of the lening
 *     CreateOntleningResponse:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           format: int32
 *           description: The lening ID
 *         name:
 *           type: string
 *           description: The name of the lening
 *         amount:
 *           type: number
 *           description: The amount of the lening
 *         itemId:
 *           type: integer
 *           format: int32
 *           description: The item ID
 *         userId:
 *           type: integer
 *           format: int32
 *           description: The user ID
 *         startDate:
 *           type: string
 *           format: date-time
 *           description: The start date of the lening
 *         endDate:
 *           type: string
 *           format: date-time
 *           description: The end date of the lening
 */

/**
 * @swagger
 * /api/leningen:
 *   get:
 *     summary: Retrieve a list of all leningen
 *     tags: [Leningen]
 *     responses:
 *       200:
 *         description: A list of leningen
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Lening'
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */
const getAllLeningen = async (ctx: Context) => {
  ctx.body = {
    items: await leningService.getAll(),
  };
};

/**
 * @swagger
 * /api/leningen/{id}:
 *   get:
 *     summary: Retrieve a lening by ID
 *     tags: [Leningen]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *           format: int32
 *         required: true
 *         description: The lening ID
 *     responses:
 *       200:
 *         description: A single lening
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   $ref: '#/components/schemas/Lening'
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */
const getLeningById = async (
  ctx: KoaContext<GetOntleningByIdResponse, IdParams>,
) => {
  ctx.body = {
    items: await leningService.getById(Number(ctx.params.id)),
  };
};

/**
 * @swagger
 * /api/leningen:
 *   post:
 *     summary: Create a new lening
 *     tags: [Leningen]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateOntleningRequest'
 *     responses:
 *       201:
 *         description: The created lening
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CreateOntleningResponse'
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */
const createLening = async (
  ctx: KoaContext<CreateOntleningResponse, void, CreateOntleningRequest>,
) => {
  const newLening = await leningService.create(
    {
      ...ctx.request.body,
      itemId: Number(ctx.request.body.itemId),
      userId: Number(ctx.request.body.userId),
      startDate: new Date(ctx.request.body.startDate),
      endDate: new Date(ctx.request.body.endDate),
    },
  );
  ctx.body = {
    items: newLening,
  };
};

/**
 * @swagger
 * /api/leningen/{id}:
 *   put:
 *     summary: Update a lening by ID
 *     tags: [Leningen]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *           format: int32
 *         required: true
 *         description: The lening ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateOntleningRequest'
 *     responses:
 *       200:
 *         description: The updated lening
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   $ref: '#/components/schemas/CreateOntleningResponse'
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */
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

/**
 * @swagger
 * /api/leningen/{id}:
 *   delete:
 *     summary: Delete a lening by ID
 *     tags: [Leningen]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *           format: int32
 *         required: true
 *         description: The lening ID
 *     responses:
 *       204:
 *         description: No content
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */
const deleteById = async (ctx: KoaContext<void, IdParams>) => {
  await prisma.ontlening.delete({ where: { id: Number(ctx.params.id) } });
  ctx.status = 204;
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({ prefix: '/api/leningen' });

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
