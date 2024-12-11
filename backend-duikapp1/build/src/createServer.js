"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = createServer;
const koa_1 = __importDefault(require("koa"));
const logging_1 = require("./core/logging");
const rest_1 = __importDefault(require("./rest"));
const index_1 = require("./data/index");
const installMiddlewares_1 = __importDefault(require("./core/installMiddlewares"));
const config_1 = __importDefault(require("config"));
const port = config_1.default.get("port");
async function createServer() {
    const app = new koa_1.default();
    (0, installMiddlewares_1.default)(app);
    await (0, index_1.initializeData)();
    (0, rest_1.default)(app);
    return {
        getApp() {
            return app;
        },
        start() {
            return new Promise((resolve) => {
                app.listen(port, () => {
                    (0, logging_1.getLogger)().info(` Server listening on http://127.0.0.1:${port}`);
                });
                resolve();
            });
        },
        async stop() {
            app.removeAllListeners();
            await (0, index_1.shutdownData)();
            (0, logging_1.getLogger)().info('bye');
        },
    };
}
