"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = __importDefault(require("@koa/router"));
const item_1 = __importDefault(require("./item"));
const user_1 = __importDefault(require("./user"));
const lening_1 = __importDefault(require("./lening"));
const activiteit_1 = __importDefault(require("./activiteit"));
const health_1 = __importDefault(require("./health"));
const inschrijving_1 = __importDefault(require("./inschrijving"));
const session_1 = __importDefault(require("./session"));
exports.default = (app) => {
    const router = new router_1.default({ prefix: '/api' });
    (0, user_1.default)(router);
    (0, item_1.default)(router);
    (0, lening_1.default)(router);
    (0, activiteit_1.default)(router);
    (0, health_1.default)(router);
    (0, inschrijving_1.default)(router);
    (0, session_1.default)(router);
    app.use(router.routes()).use(router.allowedMethods());
};
