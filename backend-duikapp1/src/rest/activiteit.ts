import Router from "@koa/router";
import type { Context } from "koa";
import * as activiteitService from "../service/activiteiten";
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
import type { IdParams } from "../types/common";
import Joi from "joi";
import validate from "../core/validation";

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
  params: Joi.object({
    id: Joi.number().required(),
  }),
};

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
  ctx: KoaContext<CreateActiviteitResponse, void, CreateActiviteitRequest>,
) => {
  const newActiviteit = await activiteitService.create({
    ...ctx.request.body,
    datum: new Date(ctx.request.body.datum),
    aantalPlaatsen: Number(ctx.request.body.aantalPlaatsen),
  });
  ctx.body = newActiviteit;
  ctx.status = 201;
};

createActiviteit.validationScheme = {
  body: Joi.object({
    naam: Joi.string().required(),
    type: Joi.string().required(),
    beschrijving: Joi.string().required(),
    datum: Joi.date().required(),
    isJeugd: Joi.bool().required(),
    plaats: Joi.string().required(),
    aantalPlaatsen: Joi.number().required(),
  }),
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
  ctx: KoaContext<UpdateActiviteitResponse, IdParams, UpdateActiviteitRequest>,
) => {
  ctx.body = await activiteitService.updateById(
    Number(ctx.params.id),
    ctx.request.body,
  );
};

updateActiviteit.validationScheme = {
  params: {
    id: Joi.number().integer().positive(),
  },
  body: {
    naam: Joi.string().required(),
    type: Joi.string().required(),
    beschrijving: Joi.string().required(),
    datum: Joi.date().required(),
    isJeugd: Joi.bool().required(),
    plaats: Joi.string().required(),
    aantalPlaatsen: Joi.number().required(),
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

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({
    prefix: "/activiteiten",
  });

  // const requireAdmin = makeRequireRole(roles.ADMIN);

  // router.use(requireAuthentication);

  router.get("/", validate(getActiviteitById.validationScheme), getAllActiviteiten);
  router.get("/:id",  validate(getActiviteitById.validationScheme),getActiviteitById);
  router.post("/",  validate(createActiviteit.validationScheme),createActiviteit);
  router.put("/:id",  validate(updateActiviteit.validationScheme),updateActiviteit);
  router.delete("/:id",  validate(deleteActiviteit.validationScheme),deleteActiviteit);

  parent.use(router.routes()).use(router.allowedMethods());
};
