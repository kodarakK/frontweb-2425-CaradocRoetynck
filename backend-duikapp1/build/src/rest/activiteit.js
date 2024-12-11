"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = __importDefault(require("@koa/router"));
const activiteitService = __importStar(require("../service/activiteiten"));
const getAllActiviteiten = async (ctx) => {
    ctx.body = {
        items: await activiteitService.getAll(),
    };
};
const getActiviteitById = async (ctx) => {
    ctx.body = await activiteitService.getById(Number(ctx.params.id));
};
const createActiviteit = async (ctx) => {
    const newActiviteit = await activiteitService.create({
        ...ctx.request.body,
        datum: new Date(ctx.request.body.datum),
        aantalPlaatsen: Number(ctx.request.body.aantalPlaatsen),
    });
    ctx.body = newActiviteit;
    ctx.status = 200;
};
const updateActiviteit = async (ctx) => {
    ctx.body = await activiteitService.updateById(Number(ctx.params.id), ctx.request.body);
};
const deleteActiviteit = async (ctx) => {
    await activiteitService.deleteById(Number(ctx.params.id));
    ctx.status = 204;
};
exports.default = (parent) => {
    const router = new router_1.default({
        prefix: "/activiteiten",
    });
    router.get("/", getAllActiviteiten);
    router.get("/:id", getActiviteitById);
    router.post("/", createActiviteit);
    router.put("/:id", updateActiviteit);
    router.delete("/:id", deleteActiviteit);
    parent.use(router.routes()).use(router.allowedMethods());
};
