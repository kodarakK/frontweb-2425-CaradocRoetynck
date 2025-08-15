import Router from "@koa/router";

// Service's
import * as activiteitService from "../service/activiteiten";
// import * as inschrijvingService from "../service/inschrijvingen";

// Types
import type { Context } from "koa";
import type {
  DuikAppContext,
  DuikAppState,
  KoaContext,
  KoaRouter,
} from "../types/koa";
import type {
  CreateActiviteitRequest,
  CreateActiviteitResponse,
  UpdateActiviteitRequest,
  UpdateActiviteitResponse,
} from "../types/activiteit";
import type {
  CreateInschrijvingRequest,
  CreateInschrijvingResponse,
  // GetAllInschrijvingResponse,
  GetInschrijvingByIdResponse,
  UpdateInschrijvingResponse,
} from "../types/inschrijving";
import type { IdParams } from "../types/common";

// Validation
import Joi from "joi";
// import { checkUserId } from "./user";
// import roles from "../core/roles";
import { makeRequireRole, requireAuthentication } from "../core/auth";
import validate from "../core/validation";
// import { requireAuthentication } from '../core/auth';
import roles from "../core/roles";
import { sendEmail } from "../core/mailer";

// import { sendEmail } from "../core/mailer";

/**
 * @swagger
 * tags:
 *   name: Activiteiten
 *   description: een activiteit die kan worden aangemaakt
 * components:
 *   schemas:
 *     Activiteit:
 *       allOf:
 *         - $ref: "#/components/schemas/Base"
 *         - type: object
 *           required:
 *             - id
 *             - datum
 *             - type
 *             - naam
 *             - beschrijving
 *             - isJeugd
 *             - plaats
 *             - aantalPlaatsen
 *           properties:
 *             naam:
 *               type: "string"
 *             type:
 *               type: "string"
 *             beschrijving:
 *               type: "string"
 *             datum:
 *               type: "string"
 *               format: "date"
 *             isJeugd:
 *               type: "boolean"
 *             plaats:
 *               type: "string"
 *             aantalPlaatsen:
 *               type: "number"
 *               format: "int32"
 *           example:
 *             id: 666
 *             type: "duik"
 *             naam: "Open Water Duik"
 *             beschrijving: "Open Water Duik voor volwassenen in de Barge"
 *             datum: "Mon Dec 09 2024 14:24:25 GMT+0100 (Midden-Europese standaardtijd)"
 *             isJeugd: false
 *             plaats: "barges"
 *             aantalPlaatsen: 10
 *   requestBodies:
 *     Activiteit:
 *       description: de info voor een activiteit op te slaan
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               naam:
 *                 type: "string"
 *               type:
 *                 type: "string"
 *               beschrijving:
 *                 type: "string"
 *               datum:
 *                 type: "string"
 *                 format: "date"
 *               isJeugd:
 *                 type: "boolean"
 *               plaats:
 *                 type: "string"
 *               aantalPlaatsen:
 *                 type: "number"
 *                 format: "int32"
 *             required:
 *               - naam
 *               - type
 *               - beschrijving
 *               - datum
 *               - isJeugd
 *               - plaats
 *               - aantalPlaatsen
 */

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
 *       - Activiteiten
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of activiteiten
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Activiteit"
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 * */
const getAllActiviteiten = async (ctx: KoaContext) => {
  ctx.body = {
    items: await activiteitService.getAll(),
  };
  // await console.log(ctx.body);
};

getAllActiviteiten.validationScheme = null;

/**
 * @swagger
 * /api/activiteiten/inschrijvingen:
 *   get:
 *     summary: Get all inschrijvingen
 *     tags:
 *       - Inschrijvingen
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of activiteiten
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Inschrijving"
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 * */

const getAllInschrijvingen = async (ctx: KoaContext) => {
  ctx.body = {
    items: await activiteitService.getAllInschrijvingen(
      Number(ctx.state.session.userId),
      ctx.state.session.roles
    ),
  };
  ctx.status = 200;
};

getAllInschrijvingen.validationScheme = null;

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
 *         description: The requested activiteit
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Activiteit"
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

const getActiviteitById = async (ctx: Context) => {
  ctx.body = await activiteitService.getById(Number(ctx.params.id));
};

getActiviteitById.validationScheme = {
  params: {
    id: Joi.number().required(),
  },
};

/**
 * @swagger
 * /api/inschrijvingen/{id}:
 *   get:
 *     summary: Get a single inschrijving
 *     tags:
 *       - Inschrijvingen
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
 *               $ref: "#/components/schemas/Inschrijving"
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

const getInsById = async (
  ctx: KoaContext<GetInschrijvingByIdResponse, IdParams>
) => {
  const inschrijving = await activiteitService.getInschrijvingById(
    Number(ctx.params.id),
    ctx.state.session.userId,
    ctx.state.session.roles
  );
  ctx.body = {
    ...inschrijving,
    userId: ctx.state.session.userId,
    activiteitId: inschrijving.Activiteit.id,
  };
};

getInsById.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

// const getInschrijvingById = async (ctx: Context) => {
//   ctx.body = await activiteitService.getInschrijvingById(ctx.params.id);
// }

// getInschrijvingById.validationScheme = {
//   params: {
//     id: Joi.number().required(),
//   },
// };

/**
 * @swagger
 * /api/activiteiten:
 *   post:
 *     summary: Create a new place
 *     tags:
 *       - Activiteiten
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       $ref: "#/components/requestBodies/Activiteit"
 *     responses:
 *       200:
 *         description: The created Activiteit
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Activiteit"
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */

const createActiviteit = async (
  ctx: KoaContext<CreateActiviteitResponse, void, CreateActiviteitRequest>
) => {
  const newActiviteit = await activiteitService.create({
    ...ctx.request.body,
    datum: new Date(ctx.request.body.datum),
    aantalPlaatsen: Number(ctx.request.body.aantalPlaatsen),
  });
  ctx.body = newActiviteit;
  ctx.status = 201;
  await sendEmail(
    "Nieuwe activiteit aangemaakt",
    `${JSON.stringify(newActiviteit)}`
  );
};

createActiviteit.validationScheme = {
  body: {
    naam: Joi.string(),
    type: Joi.string(),
    beschrijving: Joi.string(),
    datum: Joi.date(),
    isJeugd: Joi.bool(),
    plaats: Joi.string(),
    aantalPlaatsen: Joi.number(),
  },
};

/**
 * @swagger
 * /api/inschrijvingen:
 *  post:
 *    summary: Create a new inschrijving
 *    tags:
 *      - Inschrijvingen
 *    security:
 *      - bearerAuth: []
 *    requestBody:
 *      $ref: "#/components/requestBodies/Inschrijving"
 *    responses:
 *       200:
 *         description: The created Inschrijving
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Inschrijving"
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 */

const createInschrijving = async (
  ctx: KoaContext<CreateInschrijvingResponse, void, CreateInschrijvingRequest>
) => {
  const newItem = await activiteitService.createInschrijving({
    ...ctx.request.body,
    userId: ctx.state.session.userId,
    activiteitId: Number(ctx.request.body.activiteitId),
    datum: new Date(ctx.request.body.datum),
  });

  ctx.status = 201;
  ctx.body = newItem;
};

createInschrijving.validationScheme = {
  body: {
    activiteitId: Joi.number().integer().positive(),
    datum: Joi.date(),
  },
};

/**
 * @swagger
 * /api/activiteiten/{id}:
 *   put:
 *     summary: Update an existing Activiteit
 *     tags:
 *       - Activiteiten
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: "#/components/parameters/idParam"
 *     requestBody:
 *       $ref: "#/components/requestBodies/Activiteit"
 *     responses:
 *       200:
 *         description: The updated Activiteit
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Activiteit"
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

const updateActiviteit = async (
  ctx: KoaContext<UpdateActiviteitResponse, IdParams, UpdateActiviteitRequest>
) => {
  ctx.body = await activiteitService.updateById(
    Number(ctx.params.id),
    ctx.request.body
  );
  ctx.status = 201;
};

updateActiviteit.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
  body: {
    type: Joi.string().required(),
    naam: Joi.string().required(),
    beschrijving: Joi.string().required(),
    datum: Joi.date().required(),
    isJeugd: Joi.bool().required(),
    plaats: Joi.string().required(),
    aantalPlaatsen: Joi.number().required(),
  },
};

/**
 * @swagger
 * /api/inschrijvingen/{id}:
 *   put:
 *     summary: Update an existing inschrijving
 *     tags:
 *       - Inschrijvingen
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: "#/components/parameters/idParam"
 *     requestBody:
 *       $ref: "#/components/requestBodies/Inschrijving"
 *     responses:
 *       200:
 *         description: The updated Inschrijving
 *         content:
 *           application/json:
 *             schema:
 *               $ref: "#/components/schemas/Inschrijving"
 *       400:
 *         $ref: '#/components/responses/400BadRequest'
 *       401:
 *         $ref: '#/components/responses/401Unauthorized'
 *       404:
 *         $ref: '#/components/responses/404NotFound'
 */

const updateInschrijving = async (
  ctx: KoaContext<
    UpdateInschrijvingResponse,
    IdParams,
    CreateInschrijvingRequest
  >
) => {
  ctx.body = await activiteitService.updateInschrijvingById(ctx.params.id, {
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

/**
 * @swagger
 * /api/activiteiten/{id}:
 *   delete:
 *     summary: Delete a Actviteit
 *     tags:
 *       - Activiteiten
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

const deleteActiviteit = async (ctx: KoaContext<void, IdParams>) => {
  await activiteitService.deleteById(Number(ctx.params.id));
  ctx.status = 204;
};

deleteActiviteit.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

/**
 * @swagger
 * /api/inschrijvingen/{id}:
 *   delete:
 *     summary: Delete a Inschrijving
 *     tags:
 *       - Inschrijvingen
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

const deleteInschrijving = async (ctx: KoaContext<void, IdParams>) => {
  await activiteitService.deleteInschrijvingById(
    Number(ctx.params.id),
    ctx.state.session.userId
  );
  ctx.status = 204;
};

deleteInschrijving.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({
    prefix: "/activiteiten",
  });

  const requireAdmin = makeRequireRole(roles.ADMIN);

  // router.use(requireAuthentication);
  // inschrijvingen
  router.get(
    "/inschrijvingen",
    validate(getAllInschrijvingen.validationScheme),
    requireAuthentication,
    requireAdmin,
    getAllInschrijvingen
  );
  router.get(
    "/inschrijvingen/:id",
    validate(getInsById.validationScheme),
    requireAuthentication,
    getInsById
  );
  router.post(
    "/inschrijvingen",
    validate(createInschrijving.validationScheme),
    requireAuthentication,
    createInschrijving
  );
  router.put(
    "/inschrijvingen/:id",
    validate(updateInschrijving.validationScheme),
    requireAuthentication,
    updateInschrijving
  );
  router.delete(
    "/inschrijvingen/:id",
    validate(deleteInschrijving.validationScheme),
    requireAuthentication,
    deleteInschrijving
  );

  router.get("/", getAllActiviteiten);
  router.get(
    "/:id",
    validate(getActiviteitById.validationScheme),
    requireAuthentication,
    getActiviteitById
  );
  router.post(
    "/",
    validate(createActiviteit.validationScheme),
    requireAuthentication,
    createActiviteit
  );
  router.put(
    "/:id",
    validate(updateActiviteit.validationScheme),
    requireAuthentication,
    updateActiviteit
  );
  router.delete(
    "/:id",
    validate(deleteActiviteit.validationScheme),
    requireAuthentication,
    deleteActiviteit
  );

  parent.use(router.routes()).use(router.allowedMethods());
};
