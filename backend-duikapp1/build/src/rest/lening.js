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
const leningService = __importStar(require("../service/leningen"));
const data_1 = require("../data");
const getAllLeningen = async (ctx) => {
    ctx.body = {
        items: await leningService.getAll(),
    };
};
const getLeningById = async (ctx) => {
    ctx.body = {
        items: await leningService.getById(Number(ctx.params.id)),
    };
};
const createLening = async (ctx) => {
    const newLening = await leningService.create({
        ...ctx.request.body,
        itemId: Number(ctx.request.body.itemId),
        userId: Number(ctx.request.body.userId),
        startDate: new Date(ctx.request.body.startDate),
        endDate: new Date(ctx.request.body.endDate),
    });
    ctx.body = {
        items: newLening,
    };
};
const updateLening = async (ctx) => {
    ctx.body = {
        items: await leningService.updateById(Number(ctx.params.id), {
            ...ctx.request.body,
            itemId: Number(ctx.request.body.itemId),
            userId: Number(ctx.request.body.userId),
            startDate: new Date(ctx.request.body.startDate),
            endDate: new Date(ctx.request.body.endDate),
        }),
    };
};
const deleteById = async (ctx) => {
    await data_1.prisma.ontlening.delete({ where: { id: Number(ctx.params.id) } });
};
exports.default = (parent) => {
    const router = new router_1.default({ prefix: '/leningen' });
    router.get('/', getAllLeningen);
    router.get('/:id', getLeningById);
    router.post('/', createLening);
    router.put('/:id', updateLening);
    router.delete('/:id', deleteById);
    parent.use(router.routes()).use(router.allowedMethods());
};
