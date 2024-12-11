"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyJWT = exports.generateJWT = void 0;
const config_1 = __importDefault(require("config"));
const node_util_1 = __importDefault(require("node:util"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_AUDIENCE = config_1.default.get('auth.jwt.audience');
const JWT_SECRET = config_1.default.get('auth.jwt.secret');
const JWT_ISSUER = config_1.default.get('auth.jwt.issuer');
const JWT_EXPERATION_INTERVAL = config_1.default.get('auth.jwt.expirationInterval');
const asyncJWTSign = node_util_1.default.promisify(jsonwebtoken_1.default.sign);
const asyncJWTVerify = node_util_1.default.promisify(jsonwebtoken_1.default.verify);
const generateJWT = async (user) => {
    const tokenData = { roles: user.roles };
    const signOptions = {
        expiresIn: JWT_EXPERATION_INTERVAL,
        audience: JWT_AUDIENCE,
        issuer: JWT_ISSUER,
        subject: `${user.id}`,
    };
    return await asyncJWTSign(tokenData, JWT_SECRET, signOptions);
};
exports.generateJWT = generateJWT;
const verifyJWT = async (authToken) => {
    const verifyOptions = {
        audience: JWT_AUDIENCE,
        issuer: JWT_ISSUER,
    };
    return await asyncJWTVerify(authToken, JWT_SECRET, verifyOptions);
};
exports.verifyJWT = verifyJWT;
