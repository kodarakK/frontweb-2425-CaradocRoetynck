import Router from '@koa/router';
import * as userService from '../service/users';
import * as itemService from '../service/items';
import * as activiteitService from '../service/activiteiten';

import type { DuikAppContext, DuikAppState } from '../types/koa';
import type { KoaContext, KoaRouter } from '../types/koa';
import type {
  CreateUserRequest,
  // CreateUserResponse,
  GetAllUsersResponse,
  GetUserByIdResponse,
  GetUserRequest,
  LoginResponse,
  // PublicUser,
  UpdateUserRequest,
  UpdateUserResponse,
} from '../types/user';
import type { IdParams } from '../types/common';
import Joi from 'joi';
import validate from '../core/validation';
import { requireAuthentication, makeRequireRole } from '../core/auth';
import Role from '../core/roles';
import type { Next } from 'koa';
import type { GetAllInschrijvingResponse } from '../types/inschrijving';
import type { GetAllOntleningenResponse } from '../types/ontlening';

/**
 * @swagger
 * components:
 *   schemas:
 *     CreateUserRequest:
 *       type: object
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           description: The user's email
 *         password:
 *           type: string
 *           description: The user's password
 *         name:
 *           type: string
 *           description: The user's name
 *       required:
 *         - email
 *         - password
 *         - name
 *     UpdateUserRequest:
 *       type: object
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           description: The user's email
 *         name:
 *           type: string
 *           description: The user's name
 *     GetUserByIdResponse:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           format: int32
 *           description: The user ID
 *         email:
 *           type: string
 *           format: email
 *           description: The user's email
 *         name:
 *           type: string
 *           description: The user's name
 *     UpdateUserResponse:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           format: int32
 *           description: The user ID
 *         email:
 *           type: string
 *           format: email
 *           description: The user's email
 *         name:
 *           type: string
 *           description: The user's name
 *     GetAllUsersResponse:
 *       type: object
 *       properties:
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/GetUserByIdResponse'
 *     GetAllLeningResponse:
 *       type: object
 *       properties:
 *         items:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Lening'
 *     GetAllInschrijvingResponse:
 *       type: object
 *       properties:
 *         items:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               id:
 *                 type: integer
 *                 format: int32
 *                 description: The inschrijving ID
 *               userId:
 *                 type: integer
 *                 format: int32
 *                 description: The user ID
 *               activiteitId:
 *                 type: integer
 *                 format: int32
 *                 description: The activiteit ID
 *               status:
 *                 type: string
 *                 description: The status of the inschrijving
 *   responses:
 *     400BadRequest:
 *       description: Bad request
 *     401Unauthorized:
 *       description: Unauthorized
 *     403Forbidden:
 *       description: Forbidden
 *     404NotFound:
 *       description: Not found
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetAllUsersResponse'
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 */
const getAllUsers = async (ctx: KoaContext<GetAllUsersResponse>) => {
  ctx.body = {
    items: await userService.getAll(),
  };
};

getAllUsers.validationScheme = null;

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get a user by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The user ID
 *     responses:
 *       200:
 *         description: The requested user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetUserByIdResponse'
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */
const getUserById = async (
  ctx: KoaContext<GetUserByIdResponse, GetUserRequest>,
) => {
  const user = await userService.getById(
    ctx.params.id === 'me' ? ctx.state.session.userId : Number(ctx.params.id),
  );
  ctx.status = 200;
  ctx.body = user;
};

getUserById.validationScheme = {
  params: {
    id: Joi.alternatives().try(
      Joi.number().integer().positive(),
      Joi.string().valid('me'),
    ),
  },
};

/**
 * @swagger
 * /api/users/me/inschrijvingen:
 *   get:
 *     summary: Get inschrijvingen for the current user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of inschrijvingen for the current user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetAllInschrijvingResponse'
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */
const getInschrijvingByUserId = async (
  ctx: KoaContext<GetAllInschrijvingResponse>,
) => {
  ctx.body = {
    items: await activiteitService.getInschijvingByUser(
      ctx.state.session.userId,
    ),
  };
};

getInschrijvingByUserId.validationScheme = {
  params: {
    id: Joi.string().valid('me').required(),
  },
};

/**
 * @swagger
 * /api/users/me/leningen:
 *   get:
 *     summary: Get leningen for the current user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of leningen for the current user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetAllLeningResponse'
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */
const getLeningByUserId = async (
  ctx: KoaContext<GetAllOntleningenResponse>,
) => {
  ctx.body = {
    items: await itemService.getLeningByUser(ctx.state.session.userId),
  };
};

getInschrijvingByUserId.validationScheme = {
  params: {
    id: Joi.string().valid('me').required(),
  },
};

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUserRequest'
 *     responses:
 *       201:
 *         description: The created user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GetUserByIdResponse'
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */
const createUser = async (
  ctx: KoaContext<LoginResponse, void, CreateUserRequest>,
) => {
  const token = await userService.register(ctx.request.body);
  ctx.status = 200;

  ctx.body = { token };
};

createUser.validationScheme = {
  body: {
    firstName: Joi.string(),
    lastName: Joi.string(),
    email: Joi.string().email(),
    password: Joi.string(),
  },
};

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Update a user by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The user ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateUserRequest'
 *     responses:
 *       200:
 *         description: The updated user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UpdateUserResponse'
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */
const updateUser = async (
  ctx: KoaContext<UpdateUserResponse, IdParams, UpdateUserRequest>,
) => {
  const updatedUser = await userService.updateById(
    Number(ctx.params.id),
    ctx.request.body,
  );
  ctx.status = 200;
  ctx.body = updatedUser;
};

updateUser.validationScheme = {
  params: {
    id: Joi.number().integer().positive().required(),
  },
  body: {
    email: Joi.string().email(),
    firstName: Joi.string(),
    lastName: Joi.string(),
  },
};

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Delete a user by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: The user ID
 *     responses:
 *       204:
 *         description: No content
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       403:
 *         $ref: '#/components/responses/403Forbidden'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */
const deleteUser = async (ctx: KoaContext<void, IdParams>) => {
  await userService.deleteById(Number(ctx.params.id));
  ctx.status = 204;
};

export const checkUserId = async (
  ctx: KoaContext<unknown, GetUserRequest>,
  next: Next,
) => {
  const { userId, roles } = ctx.state.session;
  const { id } = ctx.params;

  if (id != 'me' && id != userId && !roles.includes(Role.ADMIN)) {
    return ctx.throw(403, 'You are not allowed to view this information', {
      code: 'FORBIDDEN',
    });
  }

  return next();
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({ prefix: '/users' });

  const requireRoleAdmin = makeRequireRole(Role.ADMIN);

  router.get('/', requireAuthentication, requireRoleAdmin, getAllUsers);

  router.get(
    '/:id',
    requireAuthentication,
    checkUserId,
    validate(getUserById.validationScheme),
    getUserById,
  );

  router.get(
    '/me/inschrijvingen',
    requireAuthentication,
    validate(getInschrijvingByUserId.validationScheme),
    getInschrijvingByUserId,
  );

  router.get(
    '/me/leningen',
    requireAuthentication,
    validate(getInschrijvingByUserId.validationScheme),
    getLeningByUserId,
  );

  router.post('/', validate(createUser.validationScheme), createUser);

  router.put(
    '/:id',
    requireAuthentication,
    checkUserId,
    validate(updateUser.validationScheme),
    updateUser,
  );

  router.delete('/:id', requireAuthentication, checkUserId, deleteUser);

  parent.use(router.routes()).use(router.allowedMethods());
};
