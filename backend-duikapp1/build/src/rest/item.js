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
const itemService = __importStar(require("../service/items"));
const getAllItems = async (ctx) => {
    ctx.body = {
        items: await itemService.getAll(),
    };
};
const getItemById = async (ctx) => {
    const item = await itemService.getById(Number(ctx.params.id));
    ctx.body = {
        items: item,
    };
};
const createItem = async (ctx) => {
    const newItem = await itemService.create({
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
const updateItem = async (ctx) => {
    const item = await itemService.updateById(Number(ctx.params.id), {
        ...ctx.request.body,
        id: Number(ctx.params.id),
        liter: Number(ctx.request.body.liter),
        isNitrox: Boolean(ctx.request.body.isNitrox),
        isJeugd: Boolean(ctx.request.body.isJeugd),
        isOctopus: Boolean(ctx.request.body.isOctopus),
    });
    ctx.body = {
        items: item,
    };
};
const deleteItem = async (ctx) => {
    ctx.body = await itemService.deleteById(ctx.params.id);
};
exports.default = (parent) => {
    const router = new router_1.default({ prefix: '/items' });
    router.get('/', getAllItems);
    router.get('/:id', getItemById);
    router.post('/', createItem);
    router.put('/:id', updateItem);
    router.delete('/:id', deleteItem);
    parent.use(router.routes()).use(router.allowedMethods());
};
