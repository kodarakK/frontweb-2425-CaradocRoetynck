import Router from "@koa/router";
import * as inschrijvingService from "../service/inschrijvingen";
import type {
  DuikAppContext,
  DuikAppState,
  KoaContext,
  KoaRouter,
} from "../types/koa";
import type {
  CreateInschrijvingRequest,
  CreateInschrijvingResponse,
  GetAllInschrijvingResponse,
  GetInschrijvingByIdResponse,
  UpdateInschrijvingResponse,
} from "../types/inschrijving";
import type { IdParams } from "../types/common";
import Joi from "joi";
import validate from "../core/validation";
import { makeRequireRole, requireAuthentication } from "../core/auth";
import roles from "../core/roles";
import { checkUserId } from "./user";

/**
 * @swagger
 * tags:
 *   name: Inschrijvingen
 *   description: a Inschrijving can be created
 * components:
 *   schemas:
 *     Inschrijving:
 *       allOf:
 *         - $ref: "#/components/schemas/Base"
 *         - type: object
 *           required:
 *             - id
 *             - datum
 *             - userId
 *             - activiteitId
 *           properties:
 *             datum:
 *               type: "string"
 *               format: "date"
 *             userId:
 *               type: "number"
 *               format: "int32"
 *             activiteitId:
 *               type: "number"
 *               format: "int32"
 *           example:
 *             id: 666
 *             datum: "Mon Dec 09 2024 15:27:32 GMT+0100 (Midden-Europese standaardtijd)"
 *             userId: 4
 *             activiteitId: 4
 *   requestBodies:
 *     Inschrijving:
 *       description: de info voor een inschrijving op te slaan
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               datum:
 *                 type: "string"
 *                 format: "date"
 *               userId:
 *                 type: "number"
 *                 format: "int32"
 *               activiteitId:
 *                 type: "number"
 *                 format: "int32"
 *             required:
 *               - datum
 *               - userId
 *               - activiteitId
 */

/**
 * @swagger
 * /api/activiteiten:
 *   get:
 *     summary: Get all actviteiten
 *     tags:
 *       - Inschrijvingen
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of Inschrijvingen
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 * */

const getAllInschrijvingen = async (
  ctx: KoaContext<GetAllInschrijvingResponse>,
) => {
  ctx.body = {
    items: await inschrijvingService.getAll(
      ctx.state.session.userId,
      ctx.state.session.roles,
    ),
  };
};

/**
 * @swagger
 * /api/activiteiten/{id}:
 *   get:
 *     summary: Get a single activiteit
 *     tags:
 *       - Activiteiten
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: "#/components/parameters/idParam"
 *     responses:
 *       200:
 *         description: The requested place
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/InschrijvingDetail"
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

getAllInschrijvingen.validationScheme = null;

const getInschrijvingByUserId = async (
  ctx: KoaContext<GetAllInschrijvingResponse>,
) => {
  ctx.body = {
    items: await inschrijvingService.getByUser(ctx.state.session.userId),
  };
};

getInschrijvingByUserId.validationScheme = null;

const getInsById = async (
  ctx: KoaContext<GetInschrijvingByIdResponse, IdParams>,
) => {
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

const createInschrijving = async (
  ctx: KoaContext<CreateInschrijvingResponse, void, CreateInschrijvingRequest>,
) => {
  console.log(ctx.state.session);
  const newItem = await inschrijvingService.create({
    ...ctx.request.body,
    userId: ctx.state.session.userId,
    activiteitId: Number(ctx.request.body.activiteitId),
    datum: new Date(ctx.request.body.datum),
  });

  ctx.body = newItem;
};

createInschrijving.validationScheme = {
  body: {
    activiteitId: Joi.number().integer().positive(),
    datum: Joi.date().less("now"),
  },
};

const updateInschrijving = async (
  ctx: KoaContext<
    UpdateInschrijvingResponse,
    IdParams,
    CreateInschrijvingRequest
  >,
) => {
  ctx.body = await inschrijvingService.updateById(ctx.params.id, {
    ...ctx.request.body,
    userId: ctx.state.session.userId,
  });
};

updateInschrijving.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
  body: {
    activiteitId: Joi.number().integer().positive(),
    datum: Joi.date().less("now"),
  },
};

const deleteInschrijving = async (ctx: KoaContext<void, IdParams>) => {
  await inschrijvingService.deleteById(
    Number(ctx.params.id),
    ctx.state.session.userId,
  );
  ctx.status = 204;
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({
    prefix: "/inschrijvingen",
  });

  const requireRoleAdmin = makeRequireRole(roles.ADMIN);

  router.get(
    "/",
    requireAuthentication,
    requireRoleAdmin,
    validate(getAllInschrijvingen.validationScheme),
    getAllInschrijvingen,
  );

  router.get(
    "/user/:id",
    requireAuthentication,
    checkUserId,
    validate(getInschrijvingByUserId.validationScheme),
    getInschrijvingByUserId,
  );

  router.get(
    "/:id",
    requireAuthentication,
    checkUserId,
    validate(getInsById.validationScheme),
    getInsById,
  );
  router.post(
    "/",
    validate(createInschrijving.validationScheme),
    createInschrijving,
  );

  router.put(
    "/:id",
    requireAuthentication,
    checkUserId,
    validate(updateInschrijving.validationScheme),
    updateInschrijving,
  );

  router.delete("/:id", requireAuthentication, checkUserId, deleteInschrijving);

  parent.use(router.routes()).use(router.allowedMethods());
};
