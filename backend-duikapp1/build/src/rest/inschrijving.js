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
const inschrijvingService = __importStar(require("../service/inschrijvingen"));
const joi_1 = __importDefault(require("joi"));
const validation_1 = __importDefault(require("../core/validation"));
const auth_1 = require("../core/auth");
const roles_1 = __importDefault(require("../core/roles"));
const user_1 = require("./user");
const getAllInschrijvingen = async (ctx) => {
    ctx.body = {
        items: await inschrijvingService.getAll(ctx.state.session.userId, ctx.state.session.roles),
    };
};
getAllInschrijvingen.validationScheme = null;
const getInschrijvingByUserId = async (ctx) => {
    ctx.body = {
        items: await inschrijvingService.getByUser(ctx.state.session.userId),
    };
};
getInschrijvingByUserId.validationScheme = null;
const getInsById = async (ctx) => {
    ctx.body = await inschrijvingService.getById(Number(ctx.params.id), ctx.state.session.userId, ctx.state.session.roles);
};
getInsById.validationScheme = {
    params: {
        id: joi_1.default.number().integer().positive(),
    },
};
const createInschrijving = async (ctx) => {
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
        activiteitId: joi_1.default.number().integer().positive(),
        datum: joi_1.default.date().less('now'),
    },
};
const updateInschrijving = async (ctx) => {
    ctx.body = await inschrijvingService.updateById(ctx.params.id, { ...ctx.request.body, userId: ctx.state.session.userId });
};
updateInschrijving.validationScheme = {
    params: {
        id: joi_1.default.number().integer().positive(),
    },
    body: {
        activiteitId: joi_1.default.number().integer().positive(),
        datum: joi_1.default.date().less('now'),
    },
};
const deleteInschrijving = async (ctx) => {
    await inschrijvingService.deleteById(Number(ctx.params.id), ctx.state.session.userId);
    ctx.status = 204;
};
exports.default = (parent) => {
    const router = new router_1.default({ prefix: '/inschrijvingen' });
    const requireRoleAdmin = (0, auth_1.makeRequireRole)(roles_1.default.ADMIN);
    router.get('/', auth_1.requireAuthentication, requireRoleAdmin, (0, validation_1.default)(getAllInschrijvingen.validationScheme), getAllInschrijvingen);
    router.get('/user/:id', auth_1.requireAuthentication, user_1.checkUserId, (0, validation_1.default)(getInschrijvingByUserId.validationScheme), getInschrijvingByUserId);
    router.get('/:id', auth_1.requireAuthentication, user_1.checkUserId, (0, validation_1.default)(getInsById.validationScheme), getInsById);
    router.post('/', (0, validation_1.default)(createInschrijving.validationScheme), createInschrijving);
    router.put('/:id', auth_1.requireAuthentication, user_1.checkUserId, (0, validation_1.default)(updateInschrijving.validationScheme), updateInschrijving);
    router.delete('/:id', auth_1.requireAuthentication, user_1.checkUserId, deleteInschrijving);
    parent.use(router.routes()).use(router.allowedMethods());
};
