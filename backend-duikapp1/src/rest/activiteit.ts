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
// import { requireAuthentication } from "../core/auth";

const getAllActiviteiten = async (ctx: KoaContext) => {
  ctx.body = {
    items: await activiteitService.getAll(),
  };
  // await console.log(ctx.body);
};

const getActiviteitById = async (ctx: Context) => {
  ctx.body = await activiteitService.getById(Number(ctx.params.id));
};

const createActiviteit = async (
  ctx: KoaContext<CreateActiviteitResponse, void, CreateActiviteitRequest>,
) => {
  const newActiviteit = await activiteitService.create({
    ...ctx.request.body,
    datum: new Date(ctx.request.body.datum),
    aantalPlaatsen: Number(ctx.request.body.aantalPlaatsen),
  });
  ctx.body = newActiviteit;
  ctx.status = 200;
};

const updateActiviteit = async (
  ctx: KoaContext<UpdateActiviteitResponse, IdParams, UpdateActiviteitRequest>,
) => {
  ctx.body = await activiteitService.updateById(
    Number(ctx.params.id),
    ctx.request.body,
  );
};

const deleteActiviteit = async (ctx: KoaContext<void, IdParams>) => {
  await activiteitService.deleteById(Number(ctx.params.id));
  ctx.status = 204;
};

export default (parent: KoaRouter) => {
  const router = new Router<DuikAppState, DuikAppContext>({
    prefix: "/activiteiten",
  });

  // router.use(requireAuthentication);

  router.get("/", getAllActiviteiten);
  router.get("/:id", getActiviteitById);
  router.post("/", createActiviteit);
  router.put("/:id", updateActiviteit);
  router.delete("/:id", deleteActiviteit);

  parent.use(router.routes()).use(router.allowedMethods());
};
