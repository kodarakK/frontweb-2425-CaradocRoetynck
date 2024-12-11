"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = validate;
const joi_1 = __importDefault(require("joi"));
const JOI_OPTIONS = {
    abortEarly: true,
    allowUnknown: false,
    convert: true,
    presence: 'required',
};
function validate(scheme) {
    const parsedScheme = {
        params: joi_1.default.object(scheme?.params || {}),
        body: joi_1.default.object(scheme?.body || {}),
        query: joi_1.default.object(scheme?.query || {}),
    };
    return (ctx, next) => {
        const errors = new Map();
        const { error: paramsError, value: paramValue } = parsedScheme.params.validate(ctx.params, JOI_OPTIONS);
        if (paramsError)
            errors.set('params', cleanupJoiError(paramsError));
        else
            ctx.params = paramValue;
        const { error: bodyError, value: bodyValue } = parsedScheme.body.validate(ctx.request.body, JOI_OPTIONS);
        if (bodyError)
            errors.set('body', cleanupJoiError(bodyError));
        else
            ctx.request.body = bodyValue;
        const { error: queryError, value: queryValue } = parsedScheme.query.validate(ctx.query, JOI_OPTIONS);
        if (queryError)
            errors.set('query', cleanupJoiError(queryError));
        else
            ctx.query = queryValue;
        if (errors.size > 0) {
            ctx.throw(400, 'validation failed, check details for more information', {
                code: 'VALIDATION_FAILED',
                details: Object.fromEntries(errors),
            });
        }
        return next();
    };
}
const cleanupJoiError = (error) => {
    const errorDetails = error.details.reduce((resultObj, { message, path, type }) => {
        const joinedPath = path.join('.') || 'value';
        if (!resultObj.has(joinedPath)) {
            resultObj.set(joinedPath, []);
        }
        resultObj.get(joinedPath).push({
            type,
            message,
        });
        return resultObj;
    }, new Map());
    return Object.fromEntries(errorDetails);
};
