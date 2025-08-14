import Router from "@koa/router";
import * as itemService from "../service/items";
import type {
  DuikAppContext,
  DuikAppState,
  KoaContext,
  KoaRouter,
} from "../types/koa";
import type {
  CreateItemRequest,
  CreateItemResponse,
  GetAllItemsResponse,
  GetItemByIdResponse,
  Item,
  UpdateItemRequest,
  UpdateItemResponse,
} from "../types/item";
import type {
  CreateOntleningRequest,
  CreateOntleningResponse,
  GetAllOntleningenResponse,
  GetOntleningByIdResponse,
  OntleningDelete,
} from "../types/ontlening";
import type { IdParams } from "../types/common";
import Joi from "joi";
import validate from "../core/validation";
import { makeRequireRole, requireAuthentication } from "../core/auth";
import roles from "../core/roles";
import { checkUserId } from "./user";
import ServiceError from "../core/serviceError";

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
  const item = await itemService.getById(Number(ctx.params.id));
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
  ctx: KoaContext<CreateItemResponse, void, CreateItemRequest>
) => {
  const newItem: Item = await itemService.create({
    ...ctx.request.body,
    type: ctx.request.body.type,
    liter: Number(ctx.request.body.liter),
    druk: Number(ctx.request.body.druk),
    isNitrox: Boolean(ctx.request.body.isNitrox),
    isJeugd: Boolean(ctx.request.body.isJeugd),
    isOctopus: Boolean(ctx.request.body.isOctopus),
  });
  ctx.body = {
    items: {
      ...newItem,
    },
  };
};

createItem.validationScheme = {
  body: {
    type: Joi.string().required(),
    liter: Joi.number().integer().positive().allow("", null).when("type", {
      is: "fles",
      then: Joi.required(),
      otherwise: Joi.optional(),
    }),
    druk: Joi.number()
      .integer()
      .positive()
      .allow("", null)
      .when("type", {
        is: "fles",
        then: Joi.required(),
        otherwise: Joi.optional(),
      })
      .when("type", {
        is: "ontspanner",
        then: Joi.required(),
        otherwise: Joi.optional(),
      }),
    maat: Joi.string().allow("", null).when("type", {
      is: "jacket",
      then: Joi.required(),
      otherwise: Joi.optional(),
    }),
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
  ctx: KoaContext<UpdateItemResponse, IdParams, UpdateItemRequest>
) => {
  const item = await itemService.updateById(Number(ctx.params.id), {
    ...ctx.request.body,
    id: Number(ctx.params.id),
    liter: Number(ctx.request.body.liter),
    druk: Number(ctx.request.body.druk),
    isNitrox: Boolean(ctx.request.body.isNitrox),
    isJeugd: Boolean(ctx.request.body.isJeugd),
    isOctopus: Boolean(ctx.request.body.isOctopus),
  });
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
    maat: Joi.string()
      .allow("", null)
      .when("type", {
        is: "jacket",
        then: Joi.optional(),
        otherwise: Joi.valid("", null),
      }),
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

const deleteItem = async (ctx: KoaContext<void, IdParams>) => {
  ctx.body = await itemService.deleteById(ctx.params.id);
};

deleteItem.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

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
 * /api/items/leningen:
 *   get:
 *     summary: Retrieve a list of all leningen
 *     tags: [Leningen]
 *     security:
 *       - bearerAuth: []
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
const getAllLeningen = async (ctx: KoaContext<GetAllOntleningenResponse>) => {
  ctx.body = {
    items: await itemService.getAllLeningen(),
  };
};

getAllLeningen.validationScheme = null;

/**
 * @swagger
 * /api/items/leningen/{id}:
 *   get:
 *     summary: Retrieve a lening by ID
 *     tags: [Leningen]
 *     security:
 *       - bearerAuth: []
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
  ctx: KoaContext<GetOntleningByIdResponse, IdParams>
) => {
  ctx.body = {
    items: await itemService.getLeningenById(Number(ctx.params.id)),
  };
};

getLeningById.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

/**
 * @swagger
 * /api/items/leningen:
 *   post:
 *     summary: Create a new lening
 *     tags: [Leningen]
 *     security:
 *       - bearerAuth: []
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
  ctx: KoaContext<CreateOntleningResponse, void, CreateOntleningRequest>
) => {
  const newLening = await itemService.createOntlening({
    itemId: Number(ctx.request.body.itemId),
    userId: Number(ctx.state.session.userId),
    startDate: new Date(ctx.request.body.startDate),
    endDate: new Date(ctx.request.body.endDate),
  });
  ctx.body = {
    newLening,
  };
  ctx.status = 201;
};

createLening.validationScheme = {
  body: {
    itemId: Joi.number().integer().positive().required(),
    startDate: Joi.date().required(),
    endDate: Joi.date().required(),
  },
};

/**
 * @swagger
 * /api/items/leningen/{id}:
 *   put:
 *     summary: Update a lening by ID
 *     tags: [Leningen]
 *     security:
 *       - bearerAuth: []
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
const updateLening = async (
  ctx: KoaContext<CreateOntleningResponse, IdParams, CreateOntleningRequest>
) => {
  ctx.body = {
    items: await itemService.updateOntleningById(Number(ctx.params.id), {
      ...ctx.request.body,
      itemId: Number(ctx.request.body.itemId),
      userId: Number(ctx.request.body.userId),
      startDate: new Date(ctx.request.body.startDate),
      endDate: new Date(ctx.request.body.endDate),
    }),
  };
};

updateLening.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
  body: {
    itemId: Joi.number().integer().positive(),
    userId: Joi.number().integer().positive(),
    startDate: Joi.date(),
    endDate: Joi.date(),
  },
};

/**
 * @swagger
 * /api/items/leningen/{id}:
 *   delete:
 *     summary: Delete a lening by ID
 *     tags: [Leningen]
 *     security:
 *       - bearerAuth: []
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
const deleteOntleningById = async (
  ctx: KoaContext<OntleningDelete, IdParams>
) => {
  ctx.body = await itemService.deleteOntleningById(ctx.params.id);
  ctx.status = 204;
};
deleteOntleningById.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};
export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({ prefix: "/items" });

  const requireAdmin = makeRequireRole(roles.ADMIN);

  router.use(requireAuthentication);

  router.get(
    "/leningen",
    validate(getAllLeningen.validationScheme),
    requireAdmin,
    getAllLeningen
  );
  router.get(
    "/leningen/:id",
    validate(getLeningById.validationScheme),
    checkUserId,
    getLeningById
  );

  router.post(
    "/leningen",
    validate(createLening.validationScheme),
    createLening
  );

  router.put(
    "/leningen/:id",
    validate(updateLening.validationScheme),
    checkUserId,
    updateLening
  );

  router.delete(
    "/leningen/:id",
    validate(deleteOntleningById.validationScheme),
    checkUserId,
    deleteOntleningById
  );

  router.get(
    "/",
    validate(getAllItems.validationScheme),
    checkUserId,
    getAllItems
  );

  router.get(
    "/:id",
    validate(getItemById.validationScheme),
    checkUserId,
    getItemById
  );

  router.post("/", validate(createItem.validationScheme), createItem);

  router.put(
    "/:id",
    validate(updateItem.validationScheme),
    // makeRequireRole(roles.ADMIN),
    updateItem
  );

  router.delete("/:id", validate(deleteItem.validationScheme), deleteItem);

  parent.use(router.routes()).use(router.allowedMethods());
};
