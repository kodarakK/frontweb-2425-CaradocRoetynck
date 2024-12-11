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
exports.checkUserId = void 0;
const router_1 = __importDefault(require("@koa/router"));
const userService = __importStar(require("../service/users"));
const joi_1 = __importDefault(require("joi"));
const validation_1 = __importDefault(require("../core/validation"));
const auth_1 = require("../core/auth");
const roles_1 = __importDefault(require("../core/roles"));
const checkUserId = async (ctx, next) => {
    const { userId, roles } = ctx.state.session;
    const { id } = ctx.params;
    if (id != 'me' && id != userId && !roles.includes(roles_1.default.ADMIN)) {
        return ctx.throw(403, 'You are not allowed to bniew this information', { code: "FORBIDDEN" });
    }
    return next();
};
exports.checkUserId = checkUserId;
const getAllUsers = async (ctx) => {
    ctx.body = {
        items: await userService.getAll(),
    };
};
getAllUsers.validationScheme = null;
const getUserById = async (ctx) => {
    const user = await userService.getById(ctx.params.id === "me" ? ctx.state.session.userId : Number(ctx.params.id));
    console.log(ctx.state);
    ctx.status = 200;
    ctx.body = user;
};
getUserById.validationScheme = {
    params: {
        id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive(), joi_1.default.string().valid("me")),
    },
};
const createUser = async (ctx) => {
    const token = await userService.register(ctx.request.body);
    ctx.body = { token };
};
createUser.validationScheme = {
    body: {
        firstName: joi_1.default.string(),
        lastName: joi_1.default.string(),
        email: joi_1.default.string().email(),
        password: joi_1.default.string().min(8).max(128),
    },
};
const updateUser = async (ctx) => {
    const user = await userService.updateById(Number(ctx.params.id), ctx.request.body);
    ctx.body = user;
};
updateUser.validationScheme = {
    params: {
        id: joi_1.default.number().integer().positive(),
    },
    body: {
        firstName: joi_1.default.string(),
        lastName: joi_1.default.string(),
        email: joi_1.default.string().email(),
    },
};
const deleteUser = async (ctx) => {
    await userService.deleteById(Number(ctx.params.id));
};
deleteUser.validationScheme = {
    params: {
        id: joi_1.default.number().integer().positive(),
    },
};
exports.default = (parent) => {
    const router = new router_1.default({ prefix: "/users" });
    const requireRoleAdmin = (0, auth_1.makeRequireRole)(roles_1.default.ADMIN);
    router.get("/", auth_1.requireAuthentication, requireRoleAdmin, (0, validation_1.default)(getAllUsers.validationScheme), getAllUsers);
    router.get("/:id", auth_1.requireAuthentication, exports.checkUserId, (0, validation_1.default)(getUserById.validationScheme), getUserById);
    router.post("/", (0, validation_1.default)(createUser.validationScheme), createUser);
    router.put("/:id", auth_1.requireAuthentication, exports.checkUserId, (0, validation_1.default)(updateUser.validationScheme), updateUser);
    router.delete("/:id", auth_1.requireAuthentication, exports.checkUserId, (0, validation_1.default)(deleteUser.validationScheme), deleteUser);
    parent.use(router.routes()).use(router.allowedMethods());
};
