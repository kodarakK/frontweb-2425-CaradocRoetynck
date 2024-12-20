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
import Joi from 'joi';
import validate from '../core/validation';
import { makeRequireRole } from '../core/auth';
import roles from '../core/roles';

/**
 * 
 * @swagger
 * tags:
 *   name: Items
 *   description: an Item can be created
 * components:
 *   schemas:
 *     Item:
 *       allOf:
 *         - $ref: "#/components/schemas/Base"
 *         - type: object
 *           required:
 *            - id
 *            - type
 *            - liter
 *            - druk
 *            - isNitrox
 *            - isJeugd
 *            - isOctopus
 *           properties:
 *             type:
 *               type: "string"
 *             liter:
 *               type: "number"
 *               format: "int32"
 *             druk:
 *               type: "number"
 *               format: "int32"
 *             isNitrox:
 *               type: "boolean"
 *             isJeugd:
 *               type: "boolean"
 *             isOctopus:
 *               type: "boolean"
 *           example:
 *             id: 666
 *             type: "fles"
 *             liter: 12
 *             druk: 200
 *             isNitrox: true
 *             isJeugd: false
 *             isOctopus: false
 *   requestBodies:
 *     Item:
 *       description: the info to store an item
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: "string"
 *               liter:
 *                 type: "number"
 *                 format: "int32"
 *               druk:
 *                 type: "number"
 *                 format: "int32"
 *               isNitrox:
 *                 type: "boolean"
 *               isJeugd:
 *                 type: "boolean"
 *               isOctopus:
 *                 type: "boolean"
 *             required:
 *               - type
 *               - liter
 *               - druk
 *               - isNitrox
 *               - isJeugd
 *               - isOctopus
 */

/**
 * 
 * @swagger
 * /api/items:
 *   get:
 *     summary: Get all items 
 *     tags:
 *       - Items 
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of items 
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Item"
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 
 */

const getAllItems = async (ctx: KoaContext<GetAllItemsResponse>) => {
  ctx.body = {
    items: await itemService.getAll(),
  };
};

getAllItems.validationScheme = null;

/**
 * 
 * @swagger 
 * /api/items/{id}:
 *   get:
 *     summary: Get a single item
 *     tags:
 *       - Items
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: "#/components/parameters/idParam"
 *     responses:
 *       200:
 *         description: The requested item 
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Item"
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 
 */

const getItemById = async (ctx: KoaContext<GetItemByIdResponse, IdParams>) => {
  const item =  await itemService.getById(Number(ctx.params.id));
  ctx.body = {
    items: item,
  };
};

getItemById.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

/**
 * @swagger
 * /api/items:
 *   post:
 *     summary: Create a new item 
 *     tags:
 *       - Items 
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       $ref: "#/components/requestBodies/Item"
 *     responses:
 *       200:
 *         description: The created item 
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Item"
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */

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

createItem.validationScheme = {
  body: {
    type: Joi.string().required(),
    liter: Joi.number().integer().positive().required(),
    druk: Joi.number().integer().positive().required(),
    maat: Joi.string().required(),
    isNitrox: Joi.boolean().required(),
    isJeugd: Joi.boolean().required(),
    isOctopus: Joi.boolean().required(),
  },
};

/**
 * @swagger
 * /api/items/{id}:
 *   put:
 *     summary: Update an existing item 
 *     tags:
 *       - Items
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: "#/components/parameters/idParam"
 *     requestBody:
 *       $ref: "#/components/requestBodies/Item"
 *     responses:
 *       200:
 *         description: The updated item 
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Item"
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

const updateItem = async (
  ctx: KoaContext<UpdateItemResponse, IdParams, UpdateItemRequest>, 
) => {
  const item = await itemService.updateById(
    Number(ctx.params.id),
    {
      ... ctx.request.body, 
      id: Number(ctx.params.id),
      liter: Number(ctx.request.body.liter),
      druk: Number(ctx.request.body.druk),
      isNitrox: Boolean(ctx.request.body.isNitrox),
      isJeugd: Boolean(ctx.request.body.isJeugd),
      isOctopus: Boolean(ctx.request.body.isOctopus),
    },
  );
  ctx.body = {
    items: item,
  };
};

updateItem.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
  body: {
    type: Joi.string(),
    liter: Joi.number().integer().positive(),
    druk: Joi.number().integer().positive(),
    maat: Joi.string(),
    isNitrox: Joi.boolean(),
    isJeugd: Joi.boolean(),
    isOctopus: Joi.boolean(),
  },
};

/**
 * @swagger
 * /api/items/{id}:
 *   delete:
 *     summary: Delete an item 
 *     tags:
 *       - Items
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: "#/components/parameters/idParam"
 *     responses:
 *       204:
 *         description: No response, the delete was successful
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

const deleteItem = async (
  ctx: KoaContext<void, IdParams>, 
) => {
  ctx.body = await itemService.deleteById(ctx.params.id);
};

deleteItem.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({ prefix: '/items' });

  // const requireAdmin = makeRequireRole(roles.ADMIN);

  router.get('/', 
    validate(getAllItems.validationScheme),
    getAllItems,
  );

  router.get('/:id', 
    validate(getItemById.validationScheme),
    getItemById,
  );

  router.post('/',
    validate(createItem.validationScheme),
    createItem,
  );

  router.put('/:id',
    validate(updateItem.validationScheme),
    makeRequireRole(roles.ADMIN),
    updateItem,
  );

  router.delete('/:id',
    validate(deleteItem.validationScheme),
    deleteItem,
  );

  parent.use(router.routes()).use(router.allowedMethods());
};
